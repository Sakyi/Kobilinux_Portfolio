import React, { useRef, useState, useEffect } from "react";
import { testimonials } from "../../data/testimonials";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import FadeIn from "../animations/FadeIn";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const scrollToIndex = (index) => {
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollTo({
        left: cardWidth * index,
        behavior: "smooth",
      });
      setCurrentIndex(index);
    }
  };

  const nextTestimonial = () => {
    const newIndex = (currentIndex + 1) % testimonials.length;
    scrollToIndex(newIndex);
  };

  const prevTestimonial = () => {
    const newIndex =
      (currentIndex - 1 + testimonials.length) % testimonials.length;
    scrollToIndex(newIndex);
  };

  const testimonialStats = [
    { value: "3x", label: "More Projects" },
    { value: "95%", label: "Client Satisfaction" },
    { value: "100%", label: "On-Time Delivery" },
    { value: "5✪", label: "Average Rating" },
  ];

  return (
    <section
      id="testimonial"
      className="relative py-20 bg-black overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-promary/10 opacity-90 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-promary/10 border border-promary/30 rounded-full mb-6">
              <Quote className="w-4 h-4 text-promary" />
              <span className="text-sm text-promary font-medium tracking-wider uppercase">
                Testimonials
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4 max-w-xl mx-auto">
              Trusted by forward-thinking teams
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="relative group">
            {/* Scroll Container */}
            <div
              ref={scrollContainerRef}
              className="overflow-x-hidden flex scroll-smooth snap-x snap-mandatory"
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id || index} // Fixed Key
                  className="w-full shrink-0 px-4 snap-start"
                >
                  <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-8 items-stretch">
                      {/* Image Section */}
                      <div className="relative w-full md:w-1/3">
                        <div className="relative h-80 rounded-2xl overflow-hidden border border-white/10">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                          />
                          {/* Stat Badge Overlay */}
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-2xl">
                              <div className="text-2xl font-bold text-promary mb-1">
                                {
                                  testimonialStats[
                                    index % testimonialStats.length
                                  ]?.value
                                }
                              </div>
                              <div className="text-xs font-medium text-gray-400 uppercase tracking-tight">
                                {
                                  testimonialStats[
                                    index % testimonialStats.length
                                  ]?.label
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="flex-1 flex flex-col justify-center py-4">
                        <Quote className="w-10 h-10 text-promary mb-6 opacity-20" />
                        <p className="text-xl md:text-2xl text-white/90 leading-relaxed italic mb-8">
                          "{testimonial.quote}"
                        </p>

                        <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                          <div>
                            <div className="text-white font-semibold text-lg">
                              {testimonial.name}
                            </div>
                            <div className="text-promary/80 text-sm">
                              {testimonial.role}, {testimonial.company}
                            </div>
                          </div>

                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${i < testimonial.rating ? "fill-promary text-promary" : "text-white/20"}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-3 mt-12">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToIndex(index)}
                  className={`transition-all duration-500 rounded-full ${
                    index === currentIndex
                      ? "bg-promary w-8 h-2"
                      : "bg-white/20 w-2 h-2 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="hidden md:flex absolute -left-6 lg:-left-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-promary/20 items-center justify-center text-white transition-all group-hover:left-0 md:group-hover:-left-6"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextTestimonial}
              className="hidden md:flex absolute -right-6 lg:-right-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-promary/20 items-center justify-center text-white transition-all group-hover:right-0 md:group-hover:-right-6"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Testimonials;
