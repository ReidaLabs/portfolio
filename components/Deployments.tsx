import React from 'react';
import { motion } from 'framer-motion';
import { DEPLOYMENTS, REUSABLE_ASSETS } from '../constants';
import { SectionTitle } from './SectionTitle';

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-gold-600 mb-2 font-display">
    {children}
  </div>
);

export const Deployments: React.FC = () => {
  return (
    <section className="py-32 px-4 md:px-10 relative z-10">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle subtitle="FIELD DEPLOYMENTS" title="現場導入の実績" align="center" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="-mt-16 mb-16 text-center text-slate-600 leading-loose max-w-3xl mx-auto tracking-wide"
        >
          顧客の現場に入り、曖昧な課題の整理から本番稼働・定着までを自分の手で届けてきました。<br className="hidden md:block" />
          各案件を「課題 → 実装したもの → 成果」の順にまとめています（顧客名は伏せています）。
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {DEPLOYMENTS.map((d, idx) => (
            <motion.article
              key={d.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="flex flex-col p-8 md:p-10 rounded-2xl bg-white/85 backdrop-blur-sm border border-slate-200 hover:border-gold-300 shadow-lg hover:shadow-xl transition-all duration-500"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-gold-600 text-xs font-bold tracking-widest font-display">{d.period}</span>
                <span className="px-3 py-1 bg-gold-50 text-gold-700 text-[10px] font-bold tracking-wider rounded-full border border-gold-200 whitespace-nowrap">
                  {d.status}
                </span>
              </div>
              <div className="text-sm text-slate-500 font-medium mb-1">{d.client}</div>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-slate-800 mb-6 leading-snug">{d.title}</h3>

              <div className="space-y-5 flex-1">
                <div>
                  <Label>Problem</Label>
                  <p className="text-sm text-slate-700 leading-relaxed">{d.problem}</p>
                </div>
                <div>
                  <Label>What I Built</Label>
                  <ul className="space-y-2">
                    {d.built.map((b, i) => (
                      <li key={i} className="text-sm text-slate-700 leading-relaxed flex items-start gap-2">
                        <span className="text-gold-500 mt-0.5">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Label>Outcome</Label>
                  <ul className="space-y-2">
                    {d.outcome.map((o, i) => (
                      <li key={i} className="text-sm text-slate-800 font-medium leading-relaxed flex items-start gap-2">
                        <span className="text-gold-500 mt-0.5">→</span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-2 flex-wrap mt-8 pt-6 border-t border-slate-100">
                {d.tech.map(t => (
                  <span key={t} className="px-3 py-1 border border-slate-200 text-slate-600 text-xs rounded-full bg-slate-50 font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Reusable assets */}
        <div className="mt-32">
          <SectionTitle subtitle="REUSABLE ASSETS" title="現場の知見を仕組みにする" align="center" />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="-mt-16 mb-16 text-center text-slate-600 leading-loose max-w-3xl mx-auto tracking-wide"
          >
            繰り返し発生する作業はツールや標準メニューにして、次の現場で使える形にしています。
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REUSABLE_ASSETS.map((a, idx) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="group p-8 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-gold-300 shadow-md hover:shadow-lg transition-all duration-500"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 rounded bg-white border border-slate-200 text-gold-600 group-hover:border-gold-400 transition-colors shadow-sm">
                    <a.icon size={20} />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-slate-800 group-hover:text-gold-700 transition-colors">{a.title}</h4>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-5">{a.desc}</p>
                <div className="flex gap-2 flex-wrap">
                  {a.tech.map(t => (
                    <span key={t} className="px-2.5 py-0.5 text-[11px] text-slate-500 border border-slate-200 rounded-full bg-slate-50">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
