"use client";

import { UnicornStudioBackground } from "./unicorn-studio-background";

export function VisualSeparator() {
  return (
    <section className="relative h-96 bg-velirion-void overflow-hidden">
      {/* Gradient overlays for smooth transition */}
      <div className="absolute inset-0 bg-gradient-to-t from-velirion-void via-transparent to-velirion-void z-10" />
      
      {/* Unicorn Studio Animation */}
      <UnicornStudioBackground />
      
      {/* Subtle gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-velirion-surge/5 via-transparent to-velirion-dawn/5 z-5" />
    </section>
  );
}
