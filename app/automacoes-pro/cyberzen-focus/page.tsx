'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RefreshCw, Maximize2, Volume2, VolumeX, Zap } from 'lucide-react';

export default function CyberZenPage() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'FOCUS' | 'BREAK'>('FOCUS');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // --- MOTOR DE ÁUDIO (BROWN NOISE GENERATOR) ---
  const toggleAudio = () => {
    if (audioEnabled) {
      // Desligar
      audioContext?.close();
      setAudioContext(null);
      setAudioEnabled(false);
    } else {
      // Ligar (Cria o som matematicamente)
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const bufferSize = 4096;
      const brownNoise = ctx.createScriptProcessor(bufferSize, 1, 1);
      
      brownNoise.onaudioprocess = function(e) {
        const output = e.outputBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 3.5; // Compensa o volume baixo
        }
      };
      
      let lastOut = 0;
      const gainNode = ctx.createGain();
      gainNode.gain.value = 0.15; // Volume inicial suave
      
      brownNoise.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      gainNodeRef.current = gainNode;
      setAudioContext(ctx);
      setAudioEnabled(true);
    }
  };

  // Timer Lógica
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Toca um "bip" final
      if (audioContext) {
        const osc = audioContext.createOscillator();
        osc.connect(audioContext.destination);
        osc.start();
        osc.stop(audioContext.currentTime + 0.5);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, audioContext]);

  // Formatador de Tempo (MM:SS)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Tela Cheia
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center relative overflow-hidden selection:bg-cyan-500 selection:text-black">
      
      {/* Background Animado (Respiração) */}
      <motion.div 
        animate={{ 
          scale: isActive ? [1, 1.05, 1] : 1,
          opacity: isActive ? [0.3, 0.5, 0.3] : 0.3
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute inset-0 pointer-events-none bg-gradient-to-b ${mode === 'FOCUS' ? 'from-cyan-900/20 to-black' : 'from-green-900/20 to-black'}`}
      />

      {/* Círculo Principal */}
      <div className="relative z-10">
        <motion.div 
          className={`w-80 h-80 md:w-96 md:h-96 rounded-full border-4 flex items-center justify-center backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]
            ${mode === 'FOCUS' ? 'border-cyan-500/30 shadow-cyan-500/20' : 'border-green-500/30 shadow-green-500/20'}
          `}
          animate={{ rotate: isActive ? 360 : 0 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {/* Segundo anel pulsante */}
          <motion.div
            animate={{ scale: isActive ? [0.9, 1.0, 0.9] : 1 }}
            transition={{ duration: 4, repeat: Infinity }}
            className={`absolute inset-4 rounded-full border-2 ${mode === 'FOCUS' ? 'border-cyan-500/20' : 'border-green-500/20'}`}
          />
        </motion.div>

        {/* Texto do Timer (Centralizado) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className={`text-xs font-mono tracking-[0.3em] mb-4 uppercase ${mode === 'FOCUS' ? 'text-cyan-400' : 'text-green-400'}`}>
            {mode === 'FOCUS' ? 'Neural Focus' : 'Recovery Mode'}
          </h2>
          <div className="text-7xl md:text-8xl font-black tracking-tighter font-mono tabular-nums">
            {formatTime(timeLeft)}
          </div>
          <p className="text-gray-500 text-xs mt-4 font-mono uppercase tracking-widest">
            {isActive ? 'System Active' : 'System Standby'}
          </p>
        </div>
      </div>

      {/* Controles */}
      <div className="relative z-10 mt-12 flex items-center gap-6">
        
        <button 
          onClick={toggleAudio}
          className={`p-4 rounded-full border transition-all ${audioEnabled ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'bg-gray-900 border-gray-800 text-gray-500'}`}
          title="Neural Noise (Brown Noise)"
        >
          {audioEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
        </button>

        <button 
          onClick={() => setIsActive(!isActive)}
          className={`p-6 rounded-full bg-white text-black hover:scale-110 transition-transform shadow-lg shadow-cyan-500/20`}
        >
          {isActive ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
        </button>

        <button 
          onClick={() => {
            setIsActive(false);
            setTimeLeft(25 * 60);
            setMode('FOCUS');
          }}
          className="p-4 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:border-gray-600 transition-colors"
        >
          <RefreshCw className="w-6 h-6" />
        </button>

      </div>

      {/* Botões Extras */}
      <div className="absolute bottom-8 flex gap-4 z-10">
        <button 
          onClick={() => {
            setIsActive(false);
            setMode(mode === 'FOCUS' ? 'BREAK' : 'FOCUS');
            setTimeLeft(mode === 'FOCUS' ? 5 * 60 : 25 * 60);
          }}
          className="text-xs font-mono text-gray-500 hover:text-white uppercase tracking-wider"
        >
          Switch to {mode === 'FOCUS' ? 'Break' : 'Focus'}
        </button>
        
        <span className="text-gray-700">|</span>

        <button 
          onClick={toggleFullScreen}
          className="text-xs font-mono text-gray-500 hover:text-white uppercase tracking-wider flex items-center gap-1"
        >
          <Maximize2 className="w-3 h-3" /> Fullscreen
        </button>
      </div>

      {/* CTA Discreto */}
      {!isActive && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed top-6 right-6 z-20"
        >
          <a 
            href="https://www.zanvexis.com/planos" 
            target="_blank"
            className="flex items-center gap-2 bg-cyan-950/30 border border-cyan-900/50 px-4 py-2 rounded-full text-xs font-mono text-cyan-400 hover:bg-cyan-900/50 transition-colors"
          >
            <Zap className="w-3 h-3" /> Unlock Pro Focus Tools
          </a>
        </motion.div>
      )}

      {/* --- BARRA DE VENDAS (ZEN STYLE) --- */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 3, duration: 1 }} // Demora 3s para aparecer (para não quebrar o foco inicial)
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[95%] max-w-3xl bg-[#0a0a0f]/90 backdrop-blur-xl border border-cyan-500/30 p-4 rounded-xl shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col md:flex-row items-center justify-between gap-4 z-50"
      >
        <div className="flex items-center gap-3">
          <div className="bg-cyan-900/30 p-2 rounded-lg border border-cyan-500/20">
            <Zap className="text-cyan-400 w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm tracking-wide">Master Your Workflow</h4>
            <p className="text-xs text-gray-400 font-mono">Get 30+ productivity tools with Zanvexis Premium.</p>
          </div>
        </div>

        <a 
          href="https://www.zanvexis.com/planos" 
          target="_blank"
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-lg text-xs uppercase tracking-widest transition-all shadow-lg shadow-cyan-500/20 border border-cyan-400/20"
        >
          Upgrade Now
        </a>
      </motion.div>

    </div>
  );
}