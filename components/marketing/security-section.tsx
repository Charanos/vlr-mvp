"use client";

import { motion } from "framer-motion";
import { Shield, Lock, CheckCircle2, FileCode, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SecuritySection() {
  return (
    <section id="security" className="py-32 bg-velirion-void relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Audited. Verified. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-surge to-velirion-growth">
              Multisig-Secured.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Security isn't an afterthought. It's our foundation. Fully audited contracts 
            and community-controlled treasury management.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Column 1: Audits */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative p-8 rounded-[32px] bg-white/5 backdrop-blur-xl border border-white/5 overflow-hidden transition-all duration-500 hover:border-velirion-surge/30 hover:shadow-2xl hover:shadow-velirion-surge/10"
          >
            {/* Gradient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-velirion-surge/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-velirion-surge/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Shield className="w-8 h-8 text-velirion-surge" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-2">Smart Contract Audit</h3>
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-5xl font-display font-bold text-velirion-surge">94</span>
                <span className="text-white/40 text-sm font-medium uppercase tracking-wider">/ 100 Score</span>
              </div>

              <div className="space-y-4 mb-8 p-6 rounded-2xl bg-black/20 border border-white/5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">Critical Issues</span>
                  <div className="flex items-center gap-2 text-velirion-growth font-semibold bg-velirion-growth/10 px-3 py-1 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    0 Found
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">High-Risk Issues</span>
                  <div className="flex items-center gap-2 text-velirion-growth font-semibold bg-velirion-growth/10 px-3 py-1 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    0 Found
                  </div>
                </div>
                <div className="pt-2">
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "94%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-velirion-surge to-blue-500 rounded-full" 
                    />
                  </div>
                </div>
              </div>

              <Button variant="ghost" className="w-full justify-between bg-white/5 hover:bg-velirion-surge hover:text-black text-white group/btn transition-all duration-300">
                View Audit Report
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Column 2: Transparency */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group relative p-8 rounded-[32px] bg-white/5 backdrop-blur-xl border border-white/5 overflow-hidden transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-white/5"
          >
            {/* Gradient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <FileCode className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-2">100% Open Source</h3>
              <p className="text-white/60 mb-8 text-sm leading-relaxed">
                Every line of code is public. Verified on Etherscan and available on GitHub.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { label: "Token Contract", status: "Verified" },
                  { label: "Presale Contract", status: "Verified" },
                  { label: "Staking Contract", status: "Verified" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-black/20 border border-white/5 hover:border-white/10 transition-colors">
                    <span className="text-sm font-medium text-white/80">{item.label}</span>
                    <div className="flex items-center gap-1.5 text-[10px] text-velirion-growth font-bold uppercase tracking-wider bg-velirion-growth/10 px-2 py-1 rounded-md">
                      <CheckCircle2 className="w-3 h-3" /> {item.status}
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="ghost" className="w-full justify-between bg-white/5 hover:bg-white hover:text-black text-white group/btn transition-all duration-300">
                View GitHub Repo
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Column 3: Architecture */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative p-8 rounded-[32px] bg-white/5 backdrop-blur-xl border border-white/5 overflow-hidden transition-all duration-500 hover:border-velirion-growth/30 hover:shadow-2xl hover:shadow-velirion-growth/10"
          >
            {/* Gradient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-velirion-growth/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-velirion-growth/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Lock className="w-8 h-8 text-velirion-growth" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-2">Multisig Treasury</h3>
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-5xl font-display font-bold text-velirion-growth">5/7</span>
                <span className="text-white/40 text-sm font-medium uppercase tracking-wider">Signatures</span>
              </div>

              <div className="space-y-4 mb-8 p-6 rounded-2xl bg-black/20 border border-white/5">
                <ul className="space-y-4">
                  {[
                    "48-hour Timelock",
                    "Public Transaction Log",
                    "Reentrancy Guards",
                    "Emergency Pause"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-white/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-velirion-growth shadow-[0_0_8px_currentColor]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Button variant="ghost" className="w-full justify-between bg-white/5 hover:bg-velirion-growth hover:text-black text-white group/btn transition-all duration-300">
                View Treasury Wallet
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
