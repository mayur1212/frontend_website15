"use client";

import Image from "next/image";

export default function PromptToProjectSection() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0f] py-20 sm:py-28">

      {/* Background glow (OUTSIDE card – OK) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/30 via-purple-500/25 to-pink-500/30 blur-[160px]" />
      </div>

      {/* Container */}
      <div className="mx-auto w-[90%] sm:w-[85%] md:w-[70%] lg:w-[60%]">

        {/* 🔒 MASTER ROUNDED MASK */}
        <div className="relative mx-auto aspect-[16/9] rounded-[28px] overflow-hidden bg-black shadow-[0_30px_100px_rgba(0,0,0,0.7)]">

          <Image
            src="/icons/prompt.png"
            alt="Project preview"
            fill
            className="object-cover"
            priority
          />

        </div>
      </div>
    </section>
  );
}
