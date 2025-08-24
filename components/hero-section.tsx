"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Code, Zap, Shield } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Content */}
        <div className="space-y-8 animate-fade-in-up">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold font-sans">
              <span className="text-foreground">Hi, I'm </span>
              <span className="text-primary">Oleh Lekh</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground">Blockchain Developer</h2>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Crafting the future of decentralized applications with cutting-edge blockchain technology. Specialized in
              smart contracts, DeFi protocols, and Web3 innovations.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/projects">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Get In Touch
              </Button>
            </Link>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">5+</div>
              <div className="text-sm text-muted-foreground">Years</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">100+</div>
              <div className="text-sm text-muted-foreground">Smart Contracts</div>
            </div>
          </div>
        </div>

        {/* Right side - Photo and cards */}
        <div className="relative animate-slide-in-right">
          {/* Profile photo placeholder */}
          <div className="relative mb-8">
            <div className="w-80 h-80 mx-auto rounded-full bg-gradient-to-br from-primary to-accent animate-pulse-glow overflow-hidden">
              <img
              src="/blockchain-developer-portrait.png"
              alt="Oleh Lekh - Blockchain Developer"
              className="w-full h-full rounded-full object-cover object-top border-4 border-background shadow-2xl"
              />
            </div>
          </div>

          {/* Floating skill cards */}
          <div className="absolute -top-4 -left-4 animate-bounce">
            <Card className="p-4 bg-card border-primary/20 shadow-lg">
              <div className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Solidity / Rust</span>
              </div>
            </Card>
          </div>

          <div className="absolute top-1/2 -right-4 animate-bounce" style={{ animationDelay: "0.5s" }}>
            <Card className="p-4 bg-card border-accent/20 shadow-lg">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">DeFi</span>
              </div>
            </Card>
          </div>

          <div className="absolute -bottom-4 left-1/4 animate-bounce" style={{ animationDelay: "1s" }}>
            <Card className="p-4 bg-card border-chart-1/20 shadow-lg">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-chart-1" />
                <span className="text-sm font-medium">Security</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
