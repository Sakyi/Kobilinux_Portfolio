import React from "react";
import RadialGradientBackground from "../animations/backgrounds/RadialGradientBackground";
import FadeIn from "../animations/FadeIn";
import { PERSONAL_INFO, STATS } from "../../utils/constants";
import { ChevronDown, Star } from "lucide-react";
import { scrollToSection } from "../../hooks/useScrollSpy";
import {
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from "@icons-pack/react-simple-icons";

const Hero = () => {
  // px-5 pt-20 pb-10
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <RadialGradientBackground variant="hero" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column Content */}
          <div className="text-left">
            <FadeIn delay={0} duration={800}>
              <div className="inline-flex items-center gap-2.5 px-4.5 py-[11px] mb-8 bg-linear-to-r from-promary/10 via-promary/15 to-promary/20 border border-promary/20 rounded-full">
                <Star className="w-4 h-4 text-white fill-white" />
                <span className="text-xs md:text-sm text-white tracking-[1.2px]">
                  {PERSONAL_INFO.title} | Based in {PERSONAL_INFO.location}
                </span>
              </div>
            </FadeIn>
            <FadeIn delay={100} duration={800}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-6 leading-tight">
                React.Js Developer Portfolio
              </h1>
            </FadeIn>
            <FadeIn delay={200} duration={800}>
              <p className="text-lg text-white/70 mb-8 max-w-[550px]">
                Building modern, Scalable Web applications with React,
                Javascript, and cutting-edge technologies. Transforming ideas
                into exceptional digital experience.
              </p>
            </FadeIn>
            <FadeIn delay={300} duration={800}>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-0 mb-12 group"
              >
                <div className="relative z-10 bg-white text-[#212121] rounded-[17px] px-6.5 py-3.25 text-base font-medium border border-white">
                  Get in Touch
                </div>
              </button>
            </FadeIn>
            <FadeIn delay={400} duration={800}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-full">
                {STATS.map((stat, index) => (
                  <div
                    key={index}
                    className="text-left border-r border-white/50 pr-10 last:border-r-0"
                  >
                    <div className="text-2xl font-normal text-promary mb-2 font-mono">
                      {stat.value}
                    </div>
                    <p className="text-sm text-white leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
          {/* Right Column - Developer Image */}
          <FadeIn delay={200} duration={800}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl aspect-4/5 max-w-125 ml-auto group">
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="absolute -inset-0.5 bg-linear-to-r from-promary/20 via-promary/10 to-promary animate-spin-slow rounded-2xl"></div>
                </div>
                {/* Image Container */}
                <div className="relative rounded-2xl overflow-hidden m-[1px] h-[calc(100%-2px)]">
                  <img
                    src="images/developer.png"
                    alt="Developer at Work"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Technology Logo */}
                <div className="absolute bottom-6 left-6 z-20">
                  <FadeIn delay={500} duration={800}>
                    <div className="flex items-center gap-4 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3">
                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiReact className="w-full h-full text-promary" />
                      </div>
                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiNextdotjs className="w-10 h-10 text-promary" />
                      </div>
                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiNodedotjs className="w-10 h-10 text-promary" />
                      </div>
                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiTailwindcss className="w-10 h-10 text-promary" />
                      </div>
                      <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiMongodb className="w-10 h-10 text-promary" />
                      </div>
                    </div>
                  </FadeIn>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ChevronDown className="w-8 h-8 text-promary" />
      </button>
    </section>
  );
};

export default Hero;
