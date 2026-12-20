import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nameImage, setNameImage] = useState<string>('');

  useEffect(() => {
    document.fonts.ready.then(() => {
      if (canvasRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          canvas.width = 400;
          canvas.height = 160; 
          
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = '#1e293b'; 
          
          // Using Noto Serif JP
          const fontSize = 56;
          ctx.font = `700 ${fontSize}px "Noto Serif JP", serif`; 
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          
          ctx.shadowColor = "rgba(0, 0, 0, 0.1)";
          ctx.shadowBlur = 2;
          ctx.shadowOffsetX = 1;
          ctx.shadowOffsetY = 1;

          // --- Composite Character Logic for "禮" (Rei) with "礻" (Ne-hen) ---
          // 1. Calculate positions to center the name
          const suffix = '田 純一';
          const suffixMetrics = ctx.measureText(suffix);
          const charApproxWidth = fontSize; 
          const totalWidth = charApproxWidth + suffixMetrics.width;
          
          const startX = (canvas.width - totalWidth) / 2;
          const y = canvas.height / 2 - 20;

          // 2. Draw suffix "田 純一"
          ctx.fillText(suffix, startX + charApproxWidth, y);

          // 3. Draw Composite "Rei" (礻 + 豊) at startX
          // Technique: Draw '礼' (for 礻), erase right side, draw '豊' (squeezed) on right.
          const reiX = startX;

          // Step A: Draw '礼' (Rei) which has the correct '礻' (Ne-hen)
          ctx.fillText('礼', reiX, y);

          // Step B: Erase the right part of '礼' (the '乚')
          ctx.globalCompositeOperation = 'destination-out';
          // Erase rectangle relative to character start.
          // Values tuned for 56px font size.
          ctx.fillRect(reiX + 22, y - 30, 40, 60);
          
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = '#1e293b'; // Reset color

          // Step C: Draw '豊' (Yutaka) squeezed into the right side
          ctx.save();
          // Translate to the cleared area
          ctx.translate(reiX + 18, y); 
          // Scale horizontally to fit '豊' into the remaining space
          ctx.scale(0.75, 1); 
          // Draw '豊'. 
          ctx.fillText('豊', 0, 0);
          ctx.restore();

          // --- End Composite Logic ---

          // Romaji Furigana
          ctx.font = '500 16px "Cinzel", serif'; 
          ctx.fillStyle = '#b08d28'; // Gold color
          ctx.textAlign = 'center';
          ctx.letterSpacing = '0.2em';
          ctx.fillText('JUNICHI REIDA', canvas.width / 2, canvas.height / 2 + 35);
          
          setNameImage(canvas.toDataURL());
        }
      }
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 md:px-10 pt-20 overflow-hidden">
      <canvas ref={canvasRef} className="hidden" />

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col items-center text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-10"
          >
            <span className="px-5 py-2 border border-gold-600/30 rounded-full bg-white/50 text-gold-600 text-xs tracking-[0.2em] uppercase font-medium backdrop-blur-sm shadow-sm">
              Portfolio 2026
            </span>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1, delay: 0.3 }}
             className="mb-8"
          >
            {nameImage && <img src={nameImage} alt="JUNICHI REIDA" className="h-32 md:h-40 object-contain" />}
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center justify-center gap-4"
          >
            <span className="text-xl md:text-2xl font-serif font-medium text-slate-700 tracking-widest">
              Forward Deployed PM <span className="text-gold-600 mx-2">/</span> Engineer
            </span>
            <span className="text-sm md:text-base font-serif text-slate-500 tracking-[0.3em]">
              Data <span className="text-gold-600 mx-1">×</span> Generative AI <span className="text-gold-600 mx-1">×</span> Finance
            </span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mt-8 mb-8"
          />

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-base md:text-lg font-serif text-slate-700 max-w-4xl mb-12 leading-loose tracking-wide"
          >
            <p className="mb-6 text-xl md:text-2xl font-semibold text-slate-900">
              顧客の現場に入り、AIを本番まで届ける。
            </p>
            <p className="text-slate-700 mb-4">
              経理業務の出身。約20年、業務の現場に入り込み、課題の発見から実装・定着までを自分の手で担ってきました。<br className="hidden md:block" />
              提案・要件定義から設計・実装、PoC、本番稼働、定着までを一気通貫で担います。<br className="hidden md:block" />
              80億レコード規模のデータ基盤構築力と、経理・財務の実務知見を掛け合わせ、<br className="hidden md:block" />
              <span className="text-gold-700 border-b border-gold-500/30 pb-1 font-medium">PoCで終わらず、業務で使われ続けるデータ × AI活用</span>を実現します。
            </p>
            <p className="text-slate-500 text-sm mt-6 flex items-center justify-center gap-4">
              <span className="flex items-center gap-2"><span className="w-1 h-1 bg-gold-500 rounded-full"></span>経理業務出身</span>
              <span className="flex items-center gap-2"><span className="w-1 h-1 bg-gold-500 rounded-full"></span>30名規模PM経験</span>
              <span className="flex items-center gap-2"><span className="w-1 h-1 bg-gold-500 rounded-full"></span>提案〜本番を一気通貫</span>
              <span className="flex items-center gap-2"><span className="w-1 h-1 bg-gold-500 rounded-full"></span>Claude Code / AI駆動開発</span>
            </p>
          </motion.div>
        </div>
      </div>
      
      <div className="hidden lg:block absolute left-10 top-1/2 -translate-y-1/2 text-slate-400 text-xs tracking-[0.6em] [writing-mode:vertical-rl] font-serif opacity-60 border-l border-slate-300 pl-6 h-72">
        顧客の現場で価値を実装する
      </div>
      <div className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 text-slate-400 text-xs tracking-[0.6em] [writing-mode:vertical-rl] font-serif opacity-60 border-r border-slate-300 pr-6 h-72">
        財務会計視点による価値創出
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-gold-500/50"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold-500/0 via-gold-500 to-gold-500/0"></div>
      </motion.div>
    </section>
  );
};