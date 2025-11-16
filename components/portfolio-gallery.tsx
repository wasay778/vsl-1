'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform Redesign',
    category: 'UI/UX Design',
    image: '/modern-e-commerce-interface.jpg',
    description: 'Complete redesign with fluid interactions',
    color: 'from-primary/40 to-accent/20',
  },
  {
    id: 2,
    title: 'Mobile App Development',
    category: 'App Development',
    image: '/mobile-app-interface.png',
    description: 'Native experience with premium design',
    color: 'from-accent/40 to-secondary/20',
  },
  {
    id: 3,
    title: 'Brand Identity System',
    category: 'Branding',
    image: '/brand-identity-guidelines.jpg',
    description: 'Cohesive visual language system',
    color: 'from-secondary/40 to-primary/20',
  },
  {
    id: 4,
    title: 'SaaS Dashboard',
    category: 'Web Development',
    image: '/modern-saas-dashboard.png',
    description: 'Real-time analytics with advanced UI',
    color: 'from-primary/40 to-secondary/20',
  },
  {
    id: 5,
    title: 'Video Production',
    category: 'Video & Media',
    image: '/video-production-studio.png',
    description: 'Cinematic content creation',
    color: 'from-accent/40 to-primary/20',
  },
  {
    id: 6,
    title: 'Marketing Campaign',
    category: 'Marketing',
    image: '/digital-marketing-campaign.png',
    description: 'Multi-channel success story',
    color: 'from-secondary/40 to-accent/20',
  },
]

export default function PortfolioGallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    // Staggered card entrance with parallax
    cardsRef.current.forEach((card, index) => {
      if (!card) return

      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          end: 'top 30%',
          scrub: 0.8,
          markers: false,
        },
        opacity: 0,
        y: 80,
        rotationX: 15,
        duration: 1,
      })

      // Parallax effect on scroll
      gsap.to(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
        y: -40,
        duration: 0.5,
      })
    })

    // Enhanced hover animations with 3D flip effect
    cardsRef.current.forEach((card) => {
      if (!card) return

      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -12,
          rotationX: -5,
          duration: 0.4,
          ease: 'back.out',
          overwrite: 'auto'
        })
        
        gsap.to(card, {
          boxShadow: '0 25px 50px rgba(100, 200, 255, 0.25), 0 0 40px rgba(220, 100, 180, 0.15)',
          duration: 0.4,
        })
      })

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          rotationX: 0,
          duration: 0.4,
          ease: 'back.out',
          overwrite: 'auto'
        })
        
        gsap.to(card, {
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
          duration: 0.4,
        })
      })
    })
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative py-24 md:py-40 px-4 md:px-8 bg-gradient-to-b from-background via-card/20 to-background overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-3xl bg-primary/10" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full blur-3xl bg-accent/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="gradient-text">Featured Work</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Showcase of innovative projects demonstrating cutting-edge design
            and technical excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="group card-3d rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
              style={{ perspective: "1000px" }}
            >
              {/* Image container with overlay */}
              <div className="relative h-72 overflow-hidden bg-card">
                <Image
                  src={
                    project.image ||
                    "/placeholder.svg?height=288&width=400&query=portfolio+project"
                  }
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Enhanced gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Color accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-6 bg-gradient-to-b from-card/95 via-card/80 to-card/60 backdrop-blur-sm border-t border-white/5">
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3 group-hover:text-primary transition-colors">
                  {project.category}
                </p>
                <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
