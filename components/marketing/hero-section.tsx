"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Cpu, Globe, Zap, Shield, Mouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UnicornStudioBackground } from "./unicorn-studio-background";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-velirion-void flex flex-col items-center justify-center">
      
      {/* LAYER 1: NASA Orion Nebula Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-velirion-void/60 z-10" /> {/* Reduced opacity from 80 to 60 */}
        <div className="absolute inset-0 bg-gradient-to-t from-velirion-void via-transparent to-velirion-void z-10" />
        <Image
          src="/orion-nebula.jpg"
          alt="Orion Nebula Background"
          fill
          className="object-cover object-center opacity-80 mix-blend-screen" 
          priority
        />
      </div>

      {/* LAYER 2: Unicorn Studio WebGL Effect - REMOVED as per request */}
      {/* <UnicornStudioBackground /> */}

      {/* LAYER 3: Horizon Glow Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[50vh] bg-gradient-to-t from-velirion-dawn/20 via-transparent to-transparent blur-3xl z-0 pointer-events-none" />
      
      {/* LAYER 4: Content */}
      <div className="relative z-20 container mx-auto px-6 pt-20 text-center">
        
        {/* Floating Satellite Elements - Rebalanced positions */}
        <FloatingBadge delay={0} x={-420} y={-200} icon={Shield} label="Security" value="Audited by CertiK" />
        <FloatingBadge delay={1} x={380} y={-200} icon={EthIcon} label="Treasury" value="$2.3M Secured" />
        <FloatingBadge delay={2} x={-480} y={200} icon={SolIcon} label="Stakers" value="8,400 Active" />
        <FloatingBadge delay={1.5} x={420} y={200} icon={Zap} label="Community" value="12,000+ Holders" />

        {/* Main Typography */}
        <motion.div 
          style={{ y: y2, opacity }}
          className="space-y-10 relative max-w-5xl mx-auto"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm text-white/80"
          >
            <div className="w-2 h-2 rounded-full bg-velirion-surge animate-pulse" />
            <span className="tracking-wide uppercase text-xs font-bold">System Status: Operational</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight relative leading-[1.1]"
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60 filter drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              Earn by Participating,
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white/90 via-white/80 to-white/40 mt-2">
              Not Just Holding.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="max-w-2xl mx-auto space-y-8"
          >
            <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed">
              Multi-chain token ecosystem with progressive staking, viral referrals, 
              and community governance. Built for real utility on Ethereum & Solana.
            </p>
            <p className="text-xs md:text-sm text-velirion-surge font-medium uppercase tracking-[0.2em]">
              Join 12,000+ holders generating passive income
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Link href="/dashboard">
              <Button 
                size="lg" 
                className="h-12 px-8 rounded-full bg-white text-black hover:bg-white/90 font-semibold text-base tracking-wide transition-all hover:scale-105 border-0 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
              >
                Enter Ecosystem
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="#presale">
              <Button 
                size="lg" 
                variant="outline"
                className="h-12 px-8 rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10 backdrop-blur-md font-medium text-base transition-all hover:scale-105 group cursor-pointer"
              >
                View Phase 3 Presale
                <ArrowRight className="ml-2 w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator - Animated Mouse */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ 
              y: [0, 12, 0],
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-1 h-1 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}

function FloatingBadge({ x, y, delay, icon: Icon, label, value }: { x: number, y: number, delay: number, icon: any, label: string, value: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{ 
        opacity: 1, 
        x: x, 
        y: y,
      }}
      transition={{ 
        duration: 1.5, 
        delay: delay, 
        ease: "easeOut" 
      }}
      className="absolute top-1/2 left-1/2 hidden xl:flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors cursor-default group"
    >
      <div className="p-2 rounded-lg bg-white/5 group-hover:bg-velirion-surge/20 transition-colors">
        <Icon className="w-4 h-4 text-white/80 group-hover:text-velirion-surge" />
      </div>
      <div className="text-left">
        <div className="text-[10px] text-white/40 uppercase tracking-wider">{label}</div>
        <div className="text-sm font-bold text-white font-mono">{value}</div>
      </div>
      {/* Connecting Line to Center (Decorational) */}
      <svg className="absolute top-1/2 right-full w-12 h-[1px] overflow-visible pointer-events-none opacity-0 group-hover:opacity-50 transition-opacity">
        <line x1="0" y1="0" x2="48" y2="0" stroke="white" strokeDasharray="2 2" />
        <circle cx="0" cy="0" r="2" fill="white" />
      </svg>
    </motion.div>
  );
}

function EthIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 32C7.163 32 0 24.837 0 16S7.163 0 16 0s16 7.163 16 16-7.163 16-16 16zm7.994-13.082L16 6.584l-7.994 12.334L16 22.635l7.994-3.717zM16 24.07L8.143 20.42 16 31.42l7.857-11-7.857 3.65z"/>
    </svg>
  )
}

function SolIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.95 21.36h22.1l-4.3 6.85H.65l4.3-6.85zm22.1-10.72H4.95l4.3-6.85h22.1l-4.3 6.85zm-26.4 5.36h22.1l-4.3 6.85H.65l4.3-6.85z"/>
    </svg>
  )
}
