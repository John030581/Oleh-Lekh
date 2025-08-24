import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { SkillsChart } from "@/components/skills-chart"
import { AnimatedBackground } from "@/components/animated-background"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Briefcase, User, FileText, Mail } from "lucide-react"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />

      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* Quick Links Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in-up">Explore My Portfolio</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/about" className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border hover:border-primary/50">
                <CardHeader className="text-center">
                  <User className="h-12 w-12 mx-auto text-primary group-hover:text-accent transition-colors" />
                  <CardTitle className="text-xl">About Me</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    Learn about my journey in blockchain development and passion for Web3.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/resume" className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border hover:border-primary/50">
                <CardHeader className="text-center">
                  <FileText className="h-12 w-12 mx-auto text-primary group-hover:text-accent transition-colors" />
                  <CardTitle className="text-xl">Resume</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    View my professional experience and download my complete resume.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/projects" className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border hover:border-primary/50">
                <CardHeader className="text-center">
                  <Briefcase className="h-12 w-12 mx-auto text-primary group-hover:text-accent transition-colors" />
                  <CardTitle className="text-xl">Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    Explore my blockchain projects and smart contract implementations.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/contact" className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border hover:border-primary/50">
                <CardHeader className="text-center">
                  <Mail className="h-12 w-12 mx-auto text-primary group-hover:text-accent transition-colors" />
                  <CardTitle className="text-xl">Contact</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    Get in touch for collaborations and blockchain opportunities.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4">Technical Skills Overview</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive view of my expertise across blockchain technologies, smart contract development, and
              full-stack Web3 applications.
            </p>
          </div>

          <div className="animate-slide-in-right">
            <SkillsChart />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">© 2025 Oleh Lekh. Building the future of decentralized applications.</p>
        </div>
      </footer>
    </div>
  )
}
