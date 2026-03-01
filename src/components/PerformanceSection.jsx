import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PerformanceSection() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Text reveal animation
      gsap.from(contentRef.current, {
        opacity: 0,
        y: 80,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // Image reveal animation
      gsap.from(imageRef.current, {
        opacity: 0,
        scale: 1.1,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-[#0b0b0d] text-white flex items-center px-8 md:px-20 py-32"
    >
      <div className="grid md:grid-cols-2 gap-16 items-center w-full">

        {/* TEXT CONTENT */}
        <div ref={contentRef}>
          <h2 className="text-4xl md:text-6xl font-semibold leading-tight">
            Precision Engineered
          </h2>

          <p className="mt-6 text-gray-400 text-lg leading-relaxed max-w-lg">
            Designed with advanced aerodynamics and performance intelligence,
            this machine delivers unmatched efficiency and smooth acceleration.
            Every curve, every detail, engineered for perfection.
          </p>
        </div>

        {/* IMAGE */}
        <div ref={imageRef} className="relative">
          <img
            src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80"
            alt="Car Detail"
            className="rounded-2xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}