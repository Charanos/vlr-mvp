"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function MarketingNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Token", href: "#token" },
    { label: "Presale", href: "#presale" },
    { label: "Staking", href: "#staking" },
    { label: "DAO", href: "#dao" },
    { label: "Roadmap", href: "#roadmap" },
  ];

  // Trust indicators removed as per user request

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        isScrolled
          ? "pt-4"
          : ""
      )}
    >
      <div className={cn(
        "mx-auto max-w-7xl px-6 lg:px-8 transition-all duration-500",
        isScrolled 
          ? "bg-velirion-void/60 backdrop-blur-xl border border-velirion-surge/20 shadow-2xl shadow-velirion-dawn/10 rounded-2xl mt-2"
          : "bg-transparent pt-2"
      )}>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/velirion-app-logo.png"
              alt="Velirion"
              width={36}
              height={36}
              className="w-10 h-10"
            />
            <span className="uppercase font-semibold font-heading text-md text-white">
              Velirion
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-white/80 hover:text-velirion-surge transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Trust indicators removed as requested */}

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link href="/join">
              <Button className="bg-velirion-surge hover:bg-velirion-surge/90 text-velirion-void font-medium">
                Enter Ecosystem →
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white hover:text-velirion-surge transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className={cn(
            "lg:hidden backdrop-blur-xl",
            isScrolled
              ? "bg-velirion-void/50 border-t border-velirion-surge/20 rounded-b-2xl"
              : "bg-velirion-void/95 border-t border-velirion-surge/20"
          )}>
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-white/80 hover:text-velirion-surge transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}

              <Link href="/join" className="block pt-4">
                <Button className="w-full bg-velirion-surge hover:bg-velirion-surge/90 text-velirion-void font-medium">
                  Get started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
