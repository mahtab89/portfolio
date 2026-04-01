import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = ["Hero", "About", "Skills", "Projects", "Contact"];

export default function ScrollProgress() {
  const progressRef = useRef();
  const dotsRef     = useRef([]);

  useEffect(() => {
    gsap.to(progressRef.current, {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    const sectionEls = document.querySelectorAll("section");

    dotsRef.current.forEach((dot, i) => {
      if (!dot || !sectionEls[i]) return;
      ScrollTrigger.create({
        trigger: sectionEls[i],
        start: "top center",
        end: "bottom center",
        onEnter:     () => gsap.to(dot, { scale: 1.7, backgroundColor: "#6366f1", boxShadow: "0 0 10px #6366f1" }),
        onEnterBack: () => gsap.to(dot, { scale: 1.7, backgroundColor: "#6366f1", boxShadow: "0 0 10px #6366f1" }),
        onLeave:     () => gsap.to(dot, { scale: 1,   backgroundColor: "#374151", boxShadow: "none" }),
        onLeaveBack: () => gsap.to(dot, { scale: 1,   backgroundColor: "#374151", boxShadow: "none" }),
      });
    });
  }, []);

  return (
    <div className="fixed left-5 top-0 h-full flex items-center z-50 hidden md:flex">
      <div className="relative h-[65%] w-[2px]" style={{ background: "rgba(255,255,255,0.06)" }}>
        {/* Progress fill */}
        <div
          ref={progressRef}
          className="absolute top-0 w-full"
          style={{
            height: "0%",
            background: "linear-gradient(to bottom, #6366f1, #8b5cf6, #ec4899)",
          }}
        />

        {/* Dots */}
        <div className="absolute -left-[5px] h-full flex flex-col justify-between">
          {sections.map((label, i) => (
            <div key={i} className="group relative">
              <div
                ref={(el) => (dotsRef.current[i] = el)}
                className="w-3 h-3 rounded-full transition-all"
                style={{ backgroundColor: "#374151" }}
              />
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[10px] px-2 py-0.5 rounded whitespace-nowrap font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ background: "rgba(0,0,0,0.8)", color: "#94a3b8" }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
