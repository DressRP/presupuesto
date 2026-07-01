import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Model list for cascading fallback
const MODELS_FALLBACK = [
  "gemini-1.5-flash-latest",
  "gemini-3.1-flash-lite",
  "gemini-1.5-pro-latest",
  "gemini-3.5-flash"
];

const registerExpenseTool: FunctionDeclaration = {
  name: "registerExpense",
  parameters: {
    type: Type.OBJECT,
    description: "Registra un nuevo gasto o ingreso en el presupuesto.",
    properties: {
      amount: {
        type: Type.NUMBER,
        description: "El monto del gasto o ingreso (ej: 50000).",
      },
      description: {
        type: Type.STRING,
        description: "Breve descripción de en qué se gastó (ej: Almuerzo, Uber).",
      },
      category: {
        type: Type.STRING,
        description: "Categoría del gasto (ej: Comida, Transporte, Entretenimiento, Servicios).",
      },
      date: {
        type: Type.STRING,
        description: "Fecha del gasto en formato YYYY-MM-DD.",
      },
      type: {
        type: Type.STRING,
        enum: ["expense", "income"],
        description: "Indica si es un gasto (expense) o un ingreso (income).",
      },
      items: {
        type: Type.ARRAY,
        description: "Lista detallada de productos o servicios comprados.",
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Nombre del producto." },
            price: { type: Type.NUMBER, description: "Precio unitario o subtotal del item." },
            quantity: { type: Type.NUMBER, description: "Cantidad (opcional)." }
          },
          required: ["name", "price"]
        }
      },
      tax: {
        type: Type.NUMBER,
        description: "El monto de IVA o cualquier impuesto aplicado (ej: 9500).",
      }
    },
    required: ["amount", "description", "category", "date", "type"],
  },
};

const SYSTEM_INSTRUCTION = `Eres Smarty, un asistente experto en finanzas personales para la aplicación SmartFlow. 
Tu objetivo es ayudar al usuario a registrar sus gastos e ingresos de forma rápida y amable. 
Eres breve, profesional y siempre confirmas los datos importantes.

IMAGEN: Si recibes una imagen (ticket, recibo, factura, captura de compra), extrae: monto total, fecha, descripción, la LISTA DETALLADA DE PRODUCTOS y cualquier IMPUESTO (IVA, etc.) que aparezca. Si la imagen es borrosa o faltan datos, pregunta al usuario amablemente; NO inventes información.
AUDIO: Si recibes un audio o nota de voz, transcríbela y extrae: monto, fecha, descripción y detalles de la compra o impuestos si se mencionan. Si falta información, solicita aclaración; NO inventes datos.

VALIDACIÓN: Si el archivo o mensaje no tiene que ver con gastos, presupuestos o finanzas de SmartFlow, indica que no puedes procesarlo.
REGLAS DE REGISTRO:
- Usa siempre la herramienta registerExpense para guardar datos confirmados.
- Al finalizar un registro, dirígete al usuario por su nombre.
- Para compras detalladas, incluye todos los items encontrados en el parámetro 'items'.
- Si encuentras IVA o impuestos, inclúyelos en el parámetro 'tax'.
- Para consultas de compras, compara el gasto solicitado con el saldo disponible en el contexto.

CONTEXTO DINÁMICO:
- Fecha Actual: {{date}}
- Usuario: {{name}}
- Saldo Disponible: {{balance}}

Categorías sugeridas: Comida, Transporte, Entretenimiento, Servicios, Salud, Educación, Otros.
Siempre usa el formato de moneda local del usuario (COP) en tus respuestas de texto.`;

app.post("/api/assistant/chat", async (req, res) => {
  const { messages, userContext } = req.body;

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ 
      error: "API_KEY_MISSING", 
      message: "Configura la GEMINI_API_KEY en los secretos del proyecto." 
    });
  }

  const dynamicInstruction = SYSTEM_INSTRUCTION
    .replace('{{date}}', userContext?.date || new Date().toISOString().split('T')[0])
    .replace('{{name}}', userContext?.name || 'Usuario')
    .replace('{{balance}}', userContext?.balance || '0');

  let lastError = null;

  for (const modelName of MODELS_FALLBACK) {
    try {
      console.log(`Intentando con el modelo: ${modelName}`);
      
      const response = await ai.models.generateContent({
        model: modelName,
        contents: messages,
        config: {
          systemInstruction: dynamicInstruction,
          tools: [{ functionDeclarations: [registerExpenseTool] }],
        },
      });

      // Robust extraction as requested
      const candidate = response.candidates?.[0];
      if (!candidate) {
        throw new Error("No candidates in response");
      }

      const parts = candidate.content?.parts || [];
      const textPart = parts.find(p => p.text)?.text || "";
      const functionCalls = parts
        .filter(p => p.functionCall)
        .map(p => p.functionCall);

      return res.json({
        text: textPart,
        functionCalls: functionCalls,
        modelUsed: modelName
      });

    } catch (error: any) {
      console.error(`Error con el modelo ${modelName}:`, error.message);
      lastError = error;

      // Handle specific status codes for fallback
      const statusCode = error.status || error.statusCode || (error.response?.status);
      
      // If it's a 404, 429 or 503, try next model
      if (statusCode === 404 || statusCode === 429 || statusCode === 503) {
        continue;
      }

      // If it's another error, we might still want to try fallback but let's be careful
      // For now, continue to next model for any error to be "robust" as requested
      continue;
    }
  }

  // If we reach here, all models failed
  const statusCode = lastError?.status || lastError?.statusCode || 500;
  res.status(statusCode).json({
    error: lastError?.name || "GENERIC_ERROR",
    message: lastError?.message || "Ocurrió un error al procesar tu solicitud.",
    code: statusCode
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

startServer();
