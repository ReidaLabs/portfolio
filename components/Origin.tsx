import React from 'react';
import { motion } from 'framer-motion';
import { ORIGIN_STEPS } from '../constants';
import { SectionTitle } from './SectionTitle';

export const Origin: React.FC = () => {
  return (
    <section className="py-32 px-4 md:px-10 relative z-10">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle subtitle="ORIGIN" title="FDEという言葉ができる前から" align="center" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="-mt-16 mb-16 text-center text-slate-600 leading-loose max-w-3xl mx-auto tracking-wide"
        >
          経理業務の出身です。約20年、業務の現場に入り込み、課題を見つけ、<br className="hidden md:block" />
          自分の手で仕組みを作り、使われ続けるところまで届けてきました。
        </motion.p>

        <ol className="grid md:grid-cols-5 gap-6">
          {ORIGIN_STEPS.map((step, idx) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="flex flex-col p-6 rounded-2xl bg-white/85 backdrop-blur-sm border border-slate-200 hover:border-gold-300 shadow-lg transition-all duration-500"
            >
              <div className="text-gold-600 text-xs font-bold tracking-widest font-display mb-2">
                {String(idx + 1).padStart(2, '0')} · {step.phase}
              </div>
              <h3 className="text-base font-serif font-bold text-slate-800 mb-3 leading-snug">{step.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed flex-1">{step.desc}</p>
              <p className="mt-4 pt-4 border-t border-slate-100 text-xs text-gold-700 font-medium leading-relaxed">
                {step.fde}
              </p>
            </motion.li>
          ))}
        </ol>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 text-center font-serif text-lg md:text-xl text-slate-800 tracking-wide"
        >
          現場に入り、業務を理解し、自分で作り、定着させる。<span className="text-gold-700">やってきたことは一貫して同じです。</span>
        </motion.p>
      </div>
    </section>
  );
};
