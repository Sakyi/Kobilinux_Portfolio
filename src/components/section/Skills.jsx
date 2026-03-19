import React, { useMemo } from "react";
import { skills } from "../../data/skills";
import FadeIn from "../animations/FadeIn";
import * as Icons from "lucide-react";

const Skills = () => {
  // Use useMemo to prevent recalculating on every render
  const skillsCategories = useMemo(() => {
    const findSkill = (name) => skills.find((s) => s.name === name);

    return {
      "Frontend Development": [
        findSkill("React.js"),
        findSkill("Next.js"),
        findSkill("TypeScript"),
        findSkill("Tailwind Css"),
        findSkill("JavaScript"),
        findSkill("Redux"),
      ].filter(Boolean),
      "Backend & APIs": [
        findSkill("Node.js"),
        findSkill("MongoDB"),
        findSkill("Rest APIs"),
      ].filter(Boolean),
      "DevOps & Cloud": [
        findSkill("AWS / Cloud"),
        findSkill("Docker"),
        findSkill("CI/CD"),
      ].filter(Boolean),
      "Other Skills": [
        findSkill("Linux Admin"),
        findSkill("Hardware Diagnostics"),
        findSkill("Cybersecurity"),
        findSkill("Network Engineering"),
        findSkill("PostgreSQL/MongoDB"),
      ].filter(Boolean),
    };
  }, []);

  const getProficiencyLevel = (level) => {
    const levels = {
      Expert: 100,
      Advanced: 75,
      Intermediate: 50,
    };
    return levels[level] || 50;
  };

  const getLevelColor = (level) => {
    const colors = {
      Expert: "text-[#8DFF69] bg-[#8DFF69]/20 border-[#8DFF69]/30",
      Advanced: "text-cyan-400 bg-cyan-500/20 border-cyan-500/30",
      Intermediate: "text-emerald-400 bg-emerald-500/20 border-emerald-500/30",
    };
    return colors[level] || "text-gray-400 bg-gray-500/20 border-gray-500/30";
  };

  return (
    <section id="skills" className="relative py-20 overflow-hidden bg-black">
      {/* Background Blobs - Fixed typo 'promary' to 'promary' */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-promary/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-promary/10 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={100} duration={800}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-promary/10 border border-promary/30 rounded-full mb-6">
              <Icons.Sparkles className="w-4 h-4 text-promary" />
              <span className="text-promary font-medium">My Expertise</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
              Skills & Technologies
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              A showcase of my technical skills and proficiency levels across
              the stack.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skillsCategories).map(
            ([category, categorySkills], categoryIndex) => (
              <FadeIn key={category} delay={100 * categoryIndex} duration={800}>
                <div className="relative h-full bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-promary/30 transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                    <div className="w-1 h-8 bg-gradient-to-b from-promary/30 to-promary/10 rounded-full"></div>
                    <h3 className="text-xl font-medium text-white">
                      {category}
                    </h3>
                  </div>

                  <div className="space-y-6">
                    {categorySkills.map((skill) => {
                      const IconComponent = Icons[skill.icon] || Icons.Code2;
                      // FIX: Changed from [] to ()
                      const proficiency = getProficiencyLevel(skill.level);

                      return (
                        <div key={skill.name} className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-white/5 rounded-lg group-hover:bg-promary/10 transition-colors">
                                <IconComponent className="w-4 h-4 text-promary" />
                              </div>
                              <div>
                                <div className="text-sm font-medium text-white">
                                  {skill.name}
                                </div>
                                <div className="text-xs text-white/50">
                                  {skill.experience}
                                </div>
                              </div>
                            </div>
                            <span
                              className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${getLevelColor(skill.level)}`}
                            >
                              {skill.level}
                            </span>
                          </div>

                          {/* Progress Bar */}
                          <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className="absolute top-0 left-0 h-full bg-gradient-to-r from-promary/40 to-promary rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `${proficiency}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </FadeIn>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
