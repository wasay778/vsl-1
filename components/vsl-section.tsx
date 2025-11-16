'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function VslSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoContainerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!containerRef.current || !videoContainerRef.current || !titleRef.current) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top center',
        end: 'center center',
        scrub: 1,
        markers: false,
      },
    })

    tl.from(titleRef.current, {
      opacity: 0,
      y: 40,
      duration: 1,
    }, 0)
      .from(
        videoContainerRef.current,
        {
          opacity: 0,
          scale: 0.95,
          duration: 1,
        },
        0.2
      )
  }, [])

  return (
    <section
      id="vsl-section"
      ref={containerRef}
      className="relative py-20 md:py-32 px-4 md:px-8 bg-gradient-to-b from-background to-card"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          ref={titleRef}
          className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text"
        >
          Our Story in Motion
        </h2>

        <div
          ref={videoContainerRef}
          className="glass-effect rounded-xl overflow-hidden glow-effect"
        >
          <div className="relative w-full aspect-video bg-card">
            {/* YouTube embed example */}
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="VSL Video"
              className="w-full h-full"
              allowFullScreen
              loading="lazy"
            />

            {/* Alternative: Video player for MP4 */}
            {/* <video
              src="/portfolio-vsl.mp4"
              className="w-full h-full object-cover"
              controls
              playsInline
            /> */}
          </div>
        </div>

        {/* Video description */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground text-lg leading-relaxed">
            Watch how we transform ideas into reality through innovative design
            and meticulous execution
          </p>
        </div>
      </div>
    </section>
  );
}
