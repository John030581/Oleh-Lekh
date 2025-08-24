"use client"

import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
}

export function AnimatedBackground() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    // Only run on client
    const initialParticles: Particle[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.1,
    }))
    setParticles(initialParticles)

    // Animation loop
    const animateParticles = () => {
      setParticles((prevParticles) =>
        prevParticles.map((particle) => {
          // Update position
          let newX = particle.x + particle.speedX
          let newY = particle.y + particle.speedY
          // Wrap around screen edges
          if (newX > window.innerWidth) newX = 0
          if (newX < 0) newX = window.innerWidth
          if (newY > window.innerHeight) newY = 0
          if (newY < 0) newY = window.innerHeight
          return {
            ...particle,
            x: newX,
            y: newY,
          }
        }),
      )
    }

    const interval = setInterval(animateParticles, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 dark:from-primary/10 dark:to-accent/10" />

      {/* Animated particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-primary/20 dark:bg-primary/30"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            transition: "all 0.05s linear",
          }}
        />
      ))}

      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 border border-primary/20 dark:border-primary/30 rotate-45 animate-pulse" />
      <div
        className="absolute top-40 right-20 w-16 h-16 bg-accent/10 dark:bg-accent/20 rounded-full animate-bounce"
        style={{ animationDuration: "3s" }}
      />
      <div
        className="absolute bottom-40 left-20 w-12 h-12 border-2 border-accent/30 dark:border-accent/40 rounded-full animate-spin"
        style={{ animationDuration: "8s" }}
      />
      <div
        className="absolute bottom-20 right-40 w-24 h-24 border border-primary/15 dark:border-primary/25 rotate-12 animate-pulse"
        style={{ animationDelay: "1s" }}
      />
    </div>
  )
}
