"use client";

import { motion } from "framer-motion";
import { Twitter, MessageCircle, Disc, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CommunitySection() {
  const testimonials = [
    {
      quote: "I've been in crypto since 2017. Velirion is the first token where I actually USE my holdings instead of just speculating.",
      author: "@cryptokevin_ke",
      followers: "8.2K followers",
      role: "Early Adopter"
    },
    {
      quote: "Referred 12 people in my first week. Already earned 600 VLR. This system WORKS. The staking boost is a game changer.",
      author: "@web3queen",
      followers: "4.5K followers",
      role: "Community Leader"
    },
    {
      quote: "Finally, a project that explains what it does in plain English. No buzzwords, just utility. The dashboard is incredible.",
      author: "@defi_dad_africa",
      followers: "12K followers",
      role: "DeFi Analyst"
    }
  ];

  const stats = [
    { label: "Token Holders", value: "12,487" },
    { label: "Active Stakers", value: "8,423" },
    { label: "Treasury Value", value: "$2.3M" },
    { label: "Audit Score", value: "94%" }
  ];

  return (
    <section className="py-32 bg-velirion-void relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-velirion-dawn/10 to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Join Africa's Fastest-Growing <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-dawn to-velirion-surge">
              Web3 Community.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Don't just take our word for it. See what thousands of active participants 
            are saying about the Velirion ecosystem.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {stats.map((stat, index) => (
            <div key={index} className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
              <p className="text-3xl font-semibold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-white/60 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 hover:shadow-xl hover:shadow-velirion-dawn/10 transition-all duration-300 relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
              
              <div className="mb-8 relative">
                <div className="text-velirion-surge text-5xl font-serif absolute -top-4 -left-2 opacity-20 group-hover:opacity-40 transition-opacity">"</div>
                <p className="text-white/90 relative z-10 pt-4 text-lg font-medium leading-relaxed italic">"{item.quote}"</p>
              </div>
              
              <div className="flex items-center gap-4 pt-6 border-t border-white/10 relative z-10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-velirion-dawn to-velirion-surge p-[2px] group-hover:scale-110 transition-transform duration-300">
                  <div className="w-full h-full rounded-full bg-velirion-void flex items-center justify-center text-white font-bold text-sm">
                    {item.author.slice(1, 3).toUpperCase()}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-white text-base">{item.author}</p>
                    {index === 1 && <span className="px-2 py-0.5 rounded-full bg-velirion-surge/20 text-[10px] font-bold text-velirion-surge uppercase tracking-wide">Top</span>}
                  </div>
                  <p className="text-xs text-white/50 font-mono mt-0.5">{item.followers} • {item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Community Channels */}
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <Button 
            size="lg" 
            className="bg-[#229ED9] hover:bg-[#229ED9]/90 text-white h-14 px-8 rounded-xl group"
          >
            <MessageCircle className="w-5 h-5 mr-2 fill-current" />
            Join Telegram (18K)
            <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
          </Button>
          
          <Button 
            size="lg" 
            className="bg-black hover:bg-black/80 border border-white/20 text-white h-14 px-8 rounded-xl group"
          >
            <Twitter className="w-5 h-5 mr-2 fill-current" />
            Follow on X (24K)
            <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
          </Button>
          
          <Button 
            size="lg" 
            className="bg-[#5865F2] hover:bg-[#5865F2]/90 text-white h-14 px-8 rounded-xl group"
          >
            <Disc className="w-5 h-5 mr-2 fill-current" />
            Join Discord (9K)
            <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
