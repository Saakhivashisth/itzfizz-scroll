import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "75%", label: "User Growth" },
  { value: "95%", label: "Client Satisfaction" },
  { value: "120%", label: "Revenue Increase" },
];

export default function Hero() {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const statsRef = useRef([]);
  const carRef = useRef(null);
  const ambientRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    // 🔥 Momentum Scroll Physics
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      const letters = headlineRef.current.querySelectorAll("span");

      // Headline Animation
      gsap.from(letters, {
        opacity: 0,
        y: 50,
        stagger: 0.08,
        duration: 1,
        ease: "power3.out",
      });

      // Stats Animation
      gsap.from(statsRef.current, {
        opacity: 0,
        y: 30,
        stagger: 0.25,
        delay: 0.6,
        duration: 1,
        ease: "power3.out",
      });

      // 🔥 Parallax Background (slowest)
      gsap.to(bgRef.current, {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1.5,
        },
      });

      // 🔥 Ambient Parallax (medium speed)
      gsap.to(ambientRef.current, {
        y: -150,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1.5,
        },
      });

      // 🔥 Car Scroll + Realistic Wheel Rotation
      gsap.to(carRef.current, {
        x: () => window.innerWidth - 450,
        rotation: 15, // realistic wheel/drive illusion
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Floating ambient idle motion
      gsap.to(ambientRef.current, {
        x: -30,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

    }, heroRef);

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="h-screen relative overflow-hidden text-white flex flex-col justify-center items-center bg-[#0b0b0d]"
    >
      {/* Background Layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-gradient-to-b from-[#0b0b0d] via-[#111113] to-[#1a1a1d]"
      />

      {/* Ambient Light */}
      <div
        ref={ambientRef}
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-white opacity-[0.04] blur-[180px] rounded-full"
      />

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.65)_100%)]" />

      {/* HEADLINE */}
      <h1
        ref={headlineRef}
        className="relative z-10 text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-[0.6em] text-center"
      >
        {"WELCOME ITZFIZZ".split("").map((char, i) => (
          <span key={i} className="inline-block">
            {char}
          </span>
        ))}
      </h1>

      {/* SUBTITLE */}
      <p className="relative z-10 mt-6 text-gray-400 text-lg tracking-wide">
        Scroll-driven interaction with smooth motion
      </p>

      {/* STATS */}
      <div className="relative z-10 flex gap-12 mt-12">
        {stats.map((stat, i) => (
          <div
            key={i}
            ref={(el) => (statsRef.current[i] = el)}
            className="bg-white/5 backdrop-blur-md border border-white/10 px-6 py-4 rounded-2xl text-center"
          >
            <h2 className="text-3xl font-semibold">{stat.value}</h2>
            <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* MAIN VISUAL */}
      <img
        ref={carRef}
        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        alt="Car"
        className="absolute bottom-12 left-0 w-[350px] md:w-[450px] drop-shadow-2xl z-10"
      />
    </section>
  );
}