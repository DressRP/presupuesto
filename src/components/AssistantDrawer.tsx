import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  parts: (
    | { text: string }
    | { inlineData: { mimeType: string; data: string } }
  )[];
  isFunctionCall?: boolean;
}

interface AssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onRegisterExpense: (data: {
    amount: number;
    description: string;
    category: string;
    date: string;
    type: 'expense' | 'income';
    items?: { name: string; price: number; quantity?: number }[];
    tax?: number;
  }) => void;
  userContext: {
    name: string;
    balance: string;
    date: string;
  };
}

export function AssistantDrawer({ isOpen, onClose, onRegisterExpense, userContext }: AssistantDrawerProps) {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      parts: [{ text: `¡Hola ${userContext.name}! Soy Smarty, tu asistente financiero. ¿En qué puedo ayudarte hoy? Puedes decirme tus gastos, subir una foto de un recibo o enviarme una nota de voz.` }] 
    }
  ]);
  const [input, setInput] = useState('');
  const [attachedFile, setAttachedFile] = useState<{ file: File; base64: string; type: string } | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<{ code?: number; message: string } | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      setError({ message: 'El archivo es demasiado grande (máximo 10MB).' });
      return;
    }

    try {
      const base64 = await fileToBase64(file);
      setAttachedFile({
        file,
        base64,
        type: file.type
      });
    } catch (err) {
      setError({ message: 'Error al procesar el archivo.' });
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const file = new File([audioBlob], 'recording.webm', { type: 'audio/webm' });
        const base64 = await fileToBase64(file);
        setAttachedFile({
          file,
          base64,
          type: 'audio/webm'
        });
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      setError({ message: 'No se pudo acceder al micrófono.' });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !attachedFile) || isLoading) return;

    const parts: any[] = [];
    if (input.trim()) parts.push({ text: input });
    if (attachedFile) {
      parts.push({ 
        inlineData: { 
          mimeType: attachedFile.type, 
          data: attachedFile.base64 
        } 
      });
    }

    const userMessage: Message = { role: 'user', parts };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setAttachedFile(null);
    setIsLoading(true);
    setError(null);

    try {
      const chatHistory = [...messages, userMessage].map(m => ({
        role: m.role,
        parts: m.parts
      }));

      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: chatHistory,
          userContext
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.code === 429) {
          setError({ message: 'He alcanzado mi límite de mensajes por ahora. Intenta de nuevo más tarde.' });
        } else if (data.code === 503) {
          setError({ message: 'El asistente está muy solicitado en este momento. Por favor, intenta de nuevo en un minuto.' });
        } else {
          setError({ message: data.message || 'Ocurrió un error inesperado.' });
        }
        setIsLoading(false);
        return;
      }

      const modelMessage: Message = { 
        role: 'model', 
        parts: [{ text: data.text || 'Entendido.' }] 
      };

      if (data.functionCalls && data.functionCalls.length > 0) {
        for (const call of data.functionCalls) {
          if (call.name === 'registerExpense') {
            onRegisterExpense(call.args);
            modelMessage.isFunctionCall = true;
          }
        }
      }

      setMessages(prev => [...prev, modelMessage]);
    } catch (err) {
      setError({ message: 'No pude conectarme con el servidor. Revisa tu conexión.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-full max-w-md bg-[#0B1929] border-l border-[#1C3A57] z-[101] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#1C3A57] flex justify-between items-center bg-[#13273D]/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-[#2AC9C0] to-[#1E5A9E] rounded-xl flex items-center justify-center shadow-lg shadow-[#2AC9C0]/20">
                  <Icons.Sparkles size={20} className="text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white leading-none">Smarty</h2>
                  <span className="text-[10px] text-[#2AC9C0] font-bold uppercase tracking-wider">Asistente IA</span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-[#1C3A57] rounded-xl text-[#717684] transition-colors"
              >
                <Icons.X size={20} />
              </button>
            </div>

            {/* Chat Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
            >
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-4 rounded-2xl text-sm relative ${
                      msg.role === 'user' 
                        ? 'bg-[#1C3A57] text-white rounded-tr-none' 
                        : 'bg-[#13273D]/60 text-[#D1D5DB] border border-[#1C3A57] rounded-tl-none'
                    }`}
                  >
                    {msg.parts.map((part: any, idx) => {
                      if (part.text) return <p key={idx}>{part.text}</p>;
                      if (part.inlineData) {
                        const isImage = part.inlineData.mimeType.startsWith('image/');
                        return (
                          <div key={idx} className="mt-2 rounded-lg overflow-hidden border border-[#1C3A57]">
                            {isImage ? (
                              <img 
                                src={`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`} 
                                alt="Attachment" 
                                className="max-w-full h-auto"
                              />
                            ) : (
                              <div className="p-3 bg-[#1C3A57] flex items-center gap-2">
                                <Icons.Music size={16} />
                                <span className="text-xs">Audio adjunto</span>
                              </div>
                            )}
                          </div>
                        );
                      }
                      return null;
                    })}
                    
                    {msg.isFunctionCall && (
                      <div className="mt-2 flex items-center gap-2 text-[#2AC9C0] font-bold text-xs bg-[#2AC9C0]/10 p-2 rounded-lg border border-[#2AC9C0]/20">
                        <Icons.CheckCircle2 size={14} />
                        Gasto registrado con éxito
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#13273D]/60 p-4 rounded-2xl rounded-tl-none border border-[#1C3A57] flex gap-1">
                    <span className="w-1.5 h-1.5 bg-[#2AC9C0] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-[#2AC9C0] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-[#2AC9C0] rounded-full animate-bounce"></span>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex justify-center">
                  <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl text-red-400 text-xs flex items-center gap-2">
                    <Icons.AlertCircle size={14} />
                    {error.message}
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-[#1C3A57] bg-[#13273D]/20">
              {attachedFile && (
                <div className="mb-3 flex items-center gap-3 p-2 bg-[#1C3A57]/40 rounded-xl border border-[#1C3A57]">
                  <div className="w-10 h-10 rounded-lg bg-[#0B1929] flex items-center justify-center overflow-hidden">
                    {attachedFile.type.startsWith('image/') ? (
                      <img 
                        src={`data:${attachedFile.type};base64,${attachedFile.base64}`} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Icons.Music size={20} className="text-[#2AC9C0]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white truncate">{attachedFile.file.name}</p>
                    <p className="text-[10px] text-[#717684]">Listo para enviar</p>
                  </div>
                  <button 
                    onClick={() => setAttachedFile(null)}
                    className="p-1.5 hover:bg-red-500/20 text-red-400 rounded-lg"
                  >
                    <Icons.Trash2 size={16} />
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*,audio/*"
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 bg-[#1C3A57] text-[#717684] hover:text-white rounded-xl transition-colors"
                  title="Adjuntar imagen o audio"
                >
                  <Icons.Paperclip size={20} />
                </button>
                
                <button
                  onMouseDown={startRecording}
                  onMouseUp={stopRecording}
                  onTouchStart={startRecording}
                  onTouchEnd={stopRecording}
                  className={`p-3 rounded-xl transition-all ${
                    isRecording 
                      ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/30' 
                      : 'bg-[#1C3A57] text-[#717684] hover:text-white'
                  }`}
                  title="Mantén para grabar audio"
                >
                  <Icons.Mic size={20} />
                </button>

                <div className="relative flex-1">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={isRecording ? 'Grabando...' : 'Escribe algo amigable...'}
                    className="w-full bg-[#0B1929] border border-[#1C3A57] rounded-2xl py-4 pl-4 pr-12 text-white text-sm focus:outline-none focus:border-[#2AC9C0] transition-colors placeholder-[#4B5563]"
                  />
                  <button
                    onClick={handleSend}
                    disabled={isLoading || (!input.trim() && !attachedFile)}
                    className="absolute right-2 top-2 bottom-2 px-3 bg-[#2AC9C0] text-[#0B1929] rounded-xl font-bold hover:bg-[#2AC9C0]/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Icons.Send size={18} />
                  </button>
                </div>
              </div>
              <p className="mt-3 text-[10px] text-[#4B5563] text-center">
                Smarty puede cometer errores. Verifica la información financiera importante.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
