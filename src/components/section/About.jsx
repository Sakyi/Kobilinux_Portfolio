import {
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "@icons-pack/react-simple-icons";
import React from "react";
import FadeIn from "../animations/FadeIn";
import { ABOUT_STATS, PERSONAL_INFO } from "../../utils/constants";
import { Code2, Download, Sparkles } from "lucide-react";
import RadialGradientBackground from "../animations/backgrounds/RadialGradientBackground";

const About = () => {
  const skills = [
    { name: "React.js", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Tailwind Css", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  ];

  return (
    <section id="about" className="relative py-20 bg-black overflow-hidden">
      <RadialGradientBackground variant="about" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* left column - Content */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-8">
              <FadeIn delay={60} duration={800}>
                <div className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-promary/30 bg-promary/10 rounded-full w-fit">
                  <Code2 className="w-4 h-4 text-promary" />
                  <span className="text-sm font-medium text-promary">
                    Full-Stack Developer
                  </span>
                  <Sparkles className="w-4 h-4 text-promary" />
                </div>
              </FadeIn>
              <FadeIn delay={100} duration={800}>
                <h2 className="text-4xl lg:text-5xl font-normal text-white leading-tight">
                  Crafting Digital Experience That Matter
                </h2>
              </FadeIn>
              <FadeIn delay={200} duration={800}>
                <div className="flex flex-col gap-4">
                  {PERSONAL_INFO.bio.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base text-white/70 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </FadeIn>
            </div>
            <FadeIn delay={300} duration={800}>
              <div className="grid grid-cols-3 gap-8">
                {ABOUT_STATS.map((stat, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-linear-to-b from-promary via-promary/50 to-promary/20 rounded-full"></div>
                    <div className="text-3xl font-normal text-white mb-2 font-mono">
                      {stat.value}
                    </div>
                    <p className="text-sm text-white/60 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={400}>
              <button
                onClick={() => window.open(PERSONAL_INFO.resume, "_blank")}
                className="inline-flex items-center gap-3 bg-white hover:bg-white/90 text-black rounded-full px-8 py-4 text-base font-medium transition-all duration-300 w-fit"
              >
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300" />
                Download Resume
              </button>
            </FadeIn>
          </div>

          {/* Right Column - Info Grid */}
          <FadeIn delay={200} duration={800}>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 relative group">
                <div className="absolute inset-0 bg-linear-to-br from-promary/10 to-promary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border-white/10 rounded-2xl p-6 hover:border-promary/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-promary/10 rounded-xl">
                      <Code2 className="w-6 h-6 text-promary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">
                        Expertise
                      </h3>
                      <p className="text-sm text-white/70 leading-relaxed">
                        Specialized in building scalabel web applications with
                        morden technologies and best practices
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute isert-0 bg-linear-to-br from-promary/10 to-promary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-promary/30 transition-all duration-300 h-full">
                  <div className="p-3 bg-promary/10 rounded-xl w-fit mb-4">
                    <Sparkles className="w-5 h-5 text-promary" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    Clean Code
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Writing maintainable, well documented code that scales
                  </p>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute isert-0 bg-linear-to-br from-promary/10 to-promary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-promary/30 transition-all duration-300 h-full">
                  <div className="p-3 bg-promary/10 rounded-xl w-fit mb-4">
                    <Download className="w-5 h-5 text-promary" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    Performance
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed ">
                    Optimizing for speed and efficiency in every project
                  </p>
                </div>
              </div>

              <div className="col-span-2 relative group">
                <div className="absolute isert-0 bg-linear-to-br from-promary/10 to-promary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-promary/30 transition-all duration-300 h-full">
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-2xl font-bold text-promary mb-1">
                        100%
                      </div>
                      <div className="text-xs text-white/60">
                        Client Satisfaction
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-promary mb-1">
                        24/7
                      </div>
                      <div className="text-xs text-white/60">
                        Support Availabel
                      </div>
                    </div>

                    <div>
                      <div className="text-2xl font-bold text-promary mb-1">
                        Fast
                      </div>
                      <div className="text-xs text-white/60">Delivery Time</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
        {/* Skills Grid Section */}
        <FadeIn delay={500} duration={800}>
          <div className="flex flex-col items-center gap-8">
            <div className="text-center">
              <h3 className="text-2xl font-normal text-white mb-2">
                Tech Stack & Expertise
              </h3>
              <p className="text-sm text-white/60">
                Technologies I work with to build amazing productions
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full max-w-4xl">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-promary/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-105"
                >
                  <skill.icon className="text-3xl text-promary" />
                  <div className="text-sm text-white/80 font-medium text-center">
                    {skill.name}
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-linear-to-br from-promary/0 to-promary/0 group-hover:from-primary/10 group-hover:to-promary/10 rounded-2xl transition-all duration-300"></div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;
