"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const carRef = useRef<HTMLImageElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // 🔹 Letter animation
    tl.from((titleRef.current as any).children, {
      opacity: 0,
      y: 80,
      stagger: 0.08,
      duration: 1,
      ease: "power3.out",
    });

    // 🔹 Stats animation
    tl.from(
      (statsRef.current as any).children,
      {
        opacity: 0,
        y: 40,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.5"
    );

    // 🔥 Car scroll animation
    gsap.to(carRef.current, {
      x: 200,
      y: 400,
      rotation: 360,
      scale: 1.2,
      ease: "none",
      scrollTrigger: {
        trigger: carRef.current,
        start: "top center",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    // 🔥 Background parallax
    gsap.to(bgRef.current, {
      y: 100,
      ease: "none",
      scrollTrigger: {
        trigger: bgRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

  }, []);

  return (
    <section className="relative h-screen flex flex-col justify-center items-center bg-black text-white overflow-hidden">
      
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-zinc-800 to-black -z-10 blur-sm"
      ></div>

      {/* Headline */}
      <h1
        ref={titleRef}
        className="text-5xl md:text-7xl tracking-[0.7em] font-light flex gap-2"
      >
        {"WELCOME".split("").map((letter, i) => (
          <span key={i} className="inline-block">
            {letter}
          </span>
        ))}
      </h1>

      {/* Stats */}
      <div
        ref={statsRef}
        className="flex gap-16 mt-12 text-center"
      >
        <div>
          <h2 className="text-3xl font-bold">98%</h2>
          <p className="text-sm opacity-70">Customer Satisfaction</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">120+</h2>
          <p className="text-sm opacity-70">Projects Completed</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">24/7</h2>
          <p className="text-sm opacity-70">Support</p>
        </div>
      </div>

      {/* Car Image */}
      <img
        ref={carRef}
        src="/car.png"
        alt="car"
        className="mt-20 w-72 object-contain drop-shadow-[0_20px_40px_rgba(255,255,255,0.3)]"
      />
    </section>
  );
}