'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skills = [
  { name: 'UI/UX Design', percentage: 95, color: 'from-primary to-accent' },
  { name: 'Web Development', percentage: 90, color: 'from-accent to-secondary' },
  { name: 'Mobile Apps', percentage: 85, color: 'from-secondary to-primary' },
  { name: 'Video Production', percentage: 88, color: 'from-primary/80 to-accent/80' },
  { name: 'Branding', percentage: 92, color: 'from-accent/80 to-secondary/80' },
  { name: 'Strategy', percentage: 87, color: 'from-secondary/80 to-primary/80' },
]

export default function AboutMeSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const skillBarsRef = useRef<(HTMLDivElement | null)[]>([])
  const textRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%',
        end: 'center center',
        scrub: 0.8,
      },
    })

    // Title animation
    tl.from(titleRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.8,
    }, 0)

    // Image parallax and fade
    tl.from(imageRef.current, {
      opacity: 0,
      x: -60,
      rotationY: -15,
      duration: 1,
    }, 0.1)

    // Text parallax
    tl.from(textRef.current, {
      opacity: 0,
      x: 60,
      duration: 1,
    }, 0.2)

    // Skill bars staggered animation
    skillBarsRef.current.forEach((bar, index) => {
      if (!bar) return

      gsap.from(bar, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'center 80%',
          end: 'center 20%',
          scrub: 0.5,
        },
        width: '0%',
        opacity: 0,
        duration: 0.8,
        delay: index * 0.1,
      })
    })
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative py-20 md:py-32 px-4 md:px-8 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-10 w-80 h-80 rounded-full blur-3xl bg-gradient-to-r from-primary/20 to-transparent" />
        <div className="absolute bottom-10 left-20 w-96 h-96 rounded-full blur-3xl bg-gradient-to-r from-accent/20 to-secondary/20" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16"
        >
          <span className="gradient-text">About Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 md:items-stretch">
          <div
            ref={imageRef}
            className="glass-effect-strong rounded-2xl overflow-hidden h-72 md:h-full glow-effect-purple relative"
          >
            <Image
                          src="https://api.dicebear.com/7.x/avataaars/svg?seed=anime&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              alt="Anime Character"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            {/* Animated border ring */}
            <div className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-primary via-accent to-secondary bg-clip-border rounded-2xl opacity-50" />
          </div>

          <div ref={textRef} className="space-y-6 flex flex-col justify-center">
            <div className="space-y-3">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-foreground leading-tight">
                Creative Professional with 10+ Years Experience
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                I'm a multidisciplinary designer and developer passionate about
                creating exceptional digital experiences. My expertise spans
                UI/UX design, web development, mobile apps, and strategic
                branding.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Every project is guided by a commitment to excellence,
                innovation, and delivering measurable results that exceed client
                expectations.
              </p>
            </div>

            {/* Animated skill bars */}
            <div className="space-y-4 pt-2">
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-foreground text-xs md:text-sm">
                      {skill.name}
                    </span>
                    <span className="text-xs font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden glass-effect">
                    <div
                      ref={(el) => {
                        if (el) skillBarsRef.current[index] = el;
                      }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color} shadow-lg`}
                      style={{
                        width: `${skill.percentage}%`,
                        boxShadow: `0 0 20px rgba(100, 200, 255, 0.3)`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
