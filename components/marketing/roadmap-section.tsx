"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";

export function RoadmapSection() {
  const milestones = [
    {
      quarter: "Q4 2025",
      title: "Foundation Deployment",
      status: "completed",
      items: [
        "Smart contract development & audits",
        "Presale Phases 1-3 launched",
        "Community of 8,400+ established",
        "$2.3M treasury secured"
      ]
    },
    {
      quarter: "Q1 2026",
      title: "Active Growth Phase",
      status: "active",
      items: [
        "Presale Phases 4-10 launch",
        "Staking protocol v1 live",
        "Referral system activation",
        "First DAO proposals"
      ]
    },
    {
      quarter: "Q2 2026",
      title: "Cross-Chain Integration",
      status: "upcoming",
      items: [
        "Solana SPL token deployment",
        "Wormhole bridge implementation",
        "Raydium liquidity pool",
        "Gate.io exchange listing"
      ]
    },
    {
      quarter: "Q3 2026",
      title: "Ecosystem Expansion",
      status: "upcoming",
      items: [
        "Full DAO governance launch",
        "NFT utility collection",
        "Fintech partnerships",
        "Mobile app release (iOS/Android)"
      ]
    },
    {
      quarter: "Q4 2026",
      title: "Market Positioning",
      status: "upcoming",
      items: [
        "Binance listing application",
        "L2 deployment (Arbitrum/Base)",
        "Grants program launch ($500K)",
        "100k+ holder milestone"
      ]
    }
  ];

  return (
    <section id="roadmap" className="py-32 bg-velirion-void relative overflow-hidden">
      {/* Background Gradients - matching app preview section */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-velirion-surge/5 to-transparent pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        {/* Sticky Header & Content Wrapper */}
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Sticky Left Column: Header */}
          <div className="relative">
            <div className="lg:sticky lg:top-32 space-y-6">
              
              <h2 className="font-display font-semibold text-4xl sm:text-6xl text-white tracking-tight capitalize">
                Our Journey this far and a look into our future
              </h2>
              
              <p className="text-lg text-white/60 max-w-md leading-relaxed">
                A roadmap built on smart utility, cross-chain infrastructure, 
                and scalable governance for the next phase of Web3.
              </p>

              {/* Abstract Visual Decoration */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-velirion-surge/30 to-velirion-growth/30 blur-[100px] rounded-full mix-blend-screen" />
              </div>
            </div>
          </div>

          {/* Right Column: Timeline */}
          <div className="relative pl-8 lg:pl-12 border-l border-white/10">
            {/* Timeline Ticks (Decorational) */}
            <div className="absolute left-0 top-0 bottom-0 w-px h-full -translate-x-[0.5px]">
              <div className="absolute inset-0 bg-repeat-y w-4 h-full opacity-20" style={{ backgroundImage: 'linear-gradient(to bottom, white 1px, transparent 1px)', backgroundSize: '100% 20px' }}></div>
            </div>

            <div className="space-y-24 py-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Quarter Indicator */}
                  <div className="absolute -left-[49px] lg:-left-[65px] top-0 text-xs font-mono text-white/40 py-1">
                    {milestone.quarter}
                  </div>

                  {/* Connector Line */}
                  <div className="absolute -left-8 lg:-left-12 top-3 w-8 lg:w-12 h-px bg-white/20" />

                  <div className="group">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-semibold text-white uppercase tracking-wide">
                        {milestone.title}
                      </h3>
                      {milestone.status === "active" && (
                        <span className="inline-block w-2 h-2 rounded-full bg-velirion-surge animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                      )}
                    </div>
                    
                    <p className="text-white/70 leading-relaxed max-w-lg">
                      {milestone.items.join(", ")}.
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
