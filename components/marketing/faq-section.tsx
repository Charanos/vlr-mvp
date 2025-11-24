"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, MessageCircle, Shield, Coins, Rocket } from "lucide-react";

export function FAQSection() {
  const faqs = [
    {
      question: "How do I participate in the Presale?",
      answer: "Connect your wallet (Metamask, Trust Wallet, or Phantom) to our dApp. Select your preferred payment network (ETH or SOL) and enter the amount you wish to contribute. Tokens are allocated immediately to your dashboard.",
      icon: Rocket
    },
    {
      question: "Is the smart contract audited?",
      answer: "Yes, our smart contracts have undergone a comprehensive audit by CertiK, achieving a 94/100 security score with zero critical vulnerabilities found. You can view the full report in our Security section.",
      icon: Shield
    },
    {
      question: "When can I claim my tokens?",
      answer: "Tokens will be claimable immediately upon TGE (Token Generation Event) at the end of the presale. Staking rewards begin accruing the moment you purchase.",
      icon: Coins
    },
    {
      question: "How does the referral system work?",
      answer: "Every holder gets a unique referral link. You earn 5% of all direct purchases made through your link in ETH/SOL, plus a 10% boost to your staking APR for every active user you refer.",
      icon: MessageCircle
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-velirion-void relative overflow-hidden">
      <div className="mx-auto max-w-3xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Frequently Asked <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-surge to-velirion-dawn">
              Questions
            </span>
          </h2>
          <p className="text-lg text-white/60">
            Everything you need to know about the Velirion ecosystem.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === index 
                  ? "bg-white/10 border-velirion-surge/30 shadow-lg shadow-velirion-surge/5" 
                  : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg transition-colors ${
                    openIndex === index ? "bg-velirion-surge/20 text-velirion-surge" : "bg-white/5 text-white/40 group-hover:text-white/80"
                  }`}>
                    <faq.icon className="w-5 h-5" />
                  </div>
                  <span className={`font-semibold text-lg transition-colors ${
                    openIndex === index ? "text-white" : "text-white/80"
                  }`}>
                    {faq.question}
                  </span>
                </div>
                <ChevronDown 
                  className={`w-5 h-5 text-white/40 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180 text-velirion-surge" : "group-hover:text-white"
                  }`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pl-[4.5rem]">
                      <p className="text-white/60 leading-relaxed border-l-2 border-white/10 pl-4">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
