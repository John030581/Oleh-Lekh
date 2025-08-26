import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Code2,
  Zap,
  Shield,
  Globe,
  Coins,
  Database,
  GitBranch,
  Cpu,
  Award,
  BookOpen,
  Users,
  Target,
} from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-primary">Oleh Lekh</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Passionate blockchain developer with 6+ years of experience building the future of decentralized
            applications
          </p>
        </div>
      </section>

      {/* Personal Story Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Story Content */}
            <div className="space-y-6 animate-fade-in-up">
              <h2 className="text-3xl font-bold mb-8">My Journey into Blockchain</h2>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  My fascination with blockchain technology began in 2019 when I first encountered Bitcoin's whitepaper.
                  What started as curiosity about decentralized systems quickly evolved into a deep passion for building
                  the infrastructure that powers Web3.
                </p>

                <p>
                  After completing my Computer Science degree, I dove headfirst into smart contract development,
                  spending countless hours mastering Solidity and understanding the intricacies of the Ethereum Virtual
                  Machine. The potential to create trustless, transparent systems that could revolutionize finance and
                  beyond was irresistible.
                </p>

                <p>
                  Over the past five years, I've had the privilege of working on groundbreaking DeFi protocols, NFT
                  marketplaces, and enterprise blockchain solutions. Each project has taught me something new about the
                  delicate balance between innovation and security in the blockchain space.
                </p>

                <p>
                  Today, I continue to push the boundaries of what's possible with blockchain technology, always keeping
                  security and user experience at the forefront of every solution I build.
                </p>
              </div>
            </div>

            {/* Visual Elements */}
            <div className="relative animate-slide-in-right">
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-6 text-center border-primary/20 hover:border-primary/50 transition-all duration-300">
                  <Award className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Certified</h3>
                  <p className="text-sm text-muted-foreground">Ethereum Developer</p>
                  <p className="text-sm text-muted-foreground">Solana Developer</p>
                </Card>

                <Card className="p-6 text-center border-accent/20 hover:border-accent/50 transition-all duration-300">
                  <BookOpen className="h-8 w-8 text-accent mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Continuous</h3>
                  <p className="text-sm text-muted-foreground">Learning</p>
                </Card>

                <Card className="p-6 text-center border-chart-1/20 hover:border-chart-1/50 transition-all duration-300">
                  <Users className="h-8 w-8 text-chart-1 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Community</h3>
                  <p className="text-sm text-muted-foreground">Contributor</p>
                  <p className="text-sm text-muted-foreground">Developer</p>
                </Card>

                <Card className="p-6 text-center border-chart-2/20 hover:border-chart-2/50 transition-all duration-300">
                  <Target className="h-8 w-8 text-chart-2 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Goal</h3>
                  <p className="text-sm text-muted-foreground">Oriented</p>
                  <p className="text-sm text-muted-foreground">Achiever</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4">Technical Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my skills across blockchain development, smart contracts, and Web3
              technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Blockchain Skills */}
            <Card className="animate-slide-in-right">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  Blockchain Development
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Solidity</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Smart Contract Security</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Web3.js / Ethers.js</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>DeFi Protocols</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Rust</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Full Stack Skills */}
            <Card className="animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-accent" />
                  Full Stack Development
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>React / Next.js</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Node.js</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>TypeScript</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Database Design</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>API Construction</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4">Areas of Specialization</h2>
            <p className="text-muted-foreground">
              Focused expertise in cutting-edge blockchain technologies and applications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up">
              <Coins className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">DeFi Development</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Building decentralized finance protocols, yield farming platforms, and automated market makers
              </p>
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                <Badge variant="secondary">Uniswap</Badge>
                <Badge variant="secondary">Compound</Badge>
                <Badge variant="secondary">Aave</Badge>
                <Badge variant="secondary">Fair launchpad</Badge>
              </div>
            </Card>

            <Card
              className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              <Shield className="h-12 w-12 text-chart-1 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Smart Contract Security</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Conducting security audits, implementing best practices, and ensuring bulletproof smart contracts
              </p>
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                <Badge variant="secondary">Auditing</Badge>
                <Badge variant="secondary">Testing</Badge>
                <Badge variant="secondary">Formal Verification</Badge>
              </div>
            </Card>

            <Card
              className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <Database className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">NFT Ecosystems</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Creating NFT marketplaces, gaming assets, and innovative token standards
              </p>
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                <Badge variant="secondary">ERC-721</Badge>
                <Badge variant="secondary">ERC-1155</Badge>
                <Badge variant="secondary">Solana</Badge>
                <Badge variant="secondary">Marketplaces</Badge>
              </div>
            </Card>

            <Card
              className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              <Zap className="h-12 w-12 text-chart-2 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Layer 2 Solutions</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Optimizing for scalability with Polygon, Arbitrum, and other L2 technologies
              </p>
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                <Badge variant="secondary">Polygon</Badge>
                <Badge variant="secondary">Arbitrum</Badge>
                <Badge variant="secondary">Optimism</Badge>
              </div>
            </Card>

            <Card
              className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <GitBranch className="h-12 w-12 text-chart-3 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Cross-Chain Development</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Building bridges and multi-chain applications for seamless interoperability
              </p>
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                <Badge variant="secondary">Ethereum</Badge>
                <Badge variant="secondary">Solana</Badge>
                <Badge variant="secondary">Base</Badge>
                <Badge variant="secondary">Polygon</Badge>
                <Badge variant="secondary">BSC</Badge>
                <Badge variant="secondary">Avalanche</Badge>
              </div>
            </Card>

            <Card
              className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: "0.5s" }}
            >
              <Cpu className="h-12 w-12 text-chart-4 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Web3 Integration</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Seamlessly connecting traditional applications with blockchain functionality
              </p>
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                <Badge variant="secondary">MetaMask</Badge>
                <Badge variant="secondary">Phantom</Badge>
                <Badge variant="secondary">WalletConnect</Badge>
                <Badge variant="secondary">IPFS</Badge>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-8">Core Values</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Security First</h3>
              <p className="text-muted-foreground">
                Every line of code is written with security as the top priority, ensuring robust and trustworthy
                applications.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">User-Centric</h3>
              <p className="text-muted-foreground">
                Building intuitive interfaces that make complex blockchain technology accessible to everyone.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-16 h-16 bg-chart-1/10 rounded-full flex items-center justify-center mx-auto">
                <Zap className="h-8 w-8 text-chart-1" />
              </div>
              <h3 className="text-xl font-semibold">Innovation</h3>
              <p className="text-muted-foreground">
                Constantly exploring new possibilities and pushing the boundaries of what's achievable with blockchain.
              </p>
            </div>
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
