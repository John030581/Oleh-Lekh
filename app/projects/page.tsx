"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ExternalLink,
  Github,
  Calendar,
  Users,
  DollarSign,
  Shield,
  Coins,
  Gamepad2,
  Building,
  Globe,
} from "lucide-react"

const projectCategories = [
  { id: "all", label: "All Projects", icon: Globe },
  { id: "defi", label: "DeFi", icon: Coins },
  { id: "nft", label: "NFT", icon: Gamepad2 },
  // { id: "enterprise", label: "Enterprise", icon: Building },
  // { id: "security", label: "Security", icon: Shield },
]

const projects = [
  // {
  //   id: 1,
  //   title: "YieldMax Protocol",
  //   category: "defi",
  //   description: "Advanced yield farming protocol with automated compounding and risk management",
  //   longDescription:
  //     "A sophisticated DeFi protocol that maximizes yield through automated strategies, featuring multi-token farming, impermanent loss protection, and dynamic rebalancing. Built with security-first approach and gas optimization.",
  //   image: "/defi-protocol-dashboard.png",
  //   technologies: ["Solidity", "Hardhat", "OpenZeppelin", "Chainlink", "React", "Web3.js"],
  //   metrics: {
  //     tvl: "$50M+",
  //     users: "15,000+",
  //     transactions: "500K+",
  //   },
  //   links: {
  //     github: "https://github.com/oleh-lekh/yieldmax-protocol",
  //     live: "https://yieldmax.defi",
  //   },
  //   status: "Live",
  //   year: "2023",
  // },
  {
    id: 2,
    title: "CryptoArt Marketplace",
    category: "nft",
    description: "Full-featured NFT marketplace with advanced trading features and creator tools",
    longDescription:
      "A comprehensive NFT marketplace supporting ERC-721 and ERC-1155 tokens with features like auctions, offers, royalties, and creator verification. Includes advanced search, collection management, and social features.",
    image: "marketplace.png",
    technologies: ["Solidity", "IPFS", "React", "Next.js", "PostgreSQL", "AWS"],
    metrics: {
      volume: "$25M+",
      users: "50,000+",
      nfts: "100K+",
    },
    links: {
      github: "https://github.com/John030581/marketplace",
      live: "https://openall.live/",
    },
    status: "Live",
    year: "2022",
  },
  {
    id: 3,
    title: "CrossChain Bridge",
    category: "defi",
    description: "Secure bridge connecting Ethereum, Polygon, and BSC, Solana, Arbitrum, Base networks",
    longDescription:
      "A trustless cross-chain bridge enabling seamless asset transfers between major EVM and Solana networks. Features include automated relayers, fraud proofs with layerzero and wormhole protocol integration.",
    image: "/bridge.png",
    technologies: ["Solidity", "Ethers.js", "Node.js", "Redis", "Docker", "AWS"],
    metrics: {
      volume: "$100M+",
      transactions: "1M+",
      chains: "3",
    },
    links: {
      github: "https://github.com/John030581/Honk-bridge-pub",
      live: "https://honkbridge.io/",
    },
    status: "Live",
    year: "2025",
  },
  {
    id: 4,
    title: "Enterprise Blockchain Solution",
    category: "enterprise",
    description: "Private blockchain network for supply chain transparency",
    longDescription:
      "A permissioned blockchain solution for enterprise supply chain management, featuring product tracking, authenticity verification, and compliance reporting. Built for scalability and enterprise integration.",
    image: "/enterprise-blockchain-dashboard.png",
    technologies: ["Hyperledger Fabric", "Node.js", "React", "MongoDB", "Docker"],
    metrics: {
      companies: "50+",
      products: "1M+",
      transactions: "10M+",
    },
    links: {
      github: "https://github.com/oleh-lekh/enterprise-blockchain",
      live: "https://supply.enterprise.com",
    },
    status: "Live",
    year: "2022",
  },
  {
    id: 5,
    title: "Smart Contract Auditor",
    category: "security",
    description: "Automated security analysis tool for smart contracts",
    longDescription:
      "An advanced static analysis tool that automatically detects common vulnerabilities in smart contracts, provides detailed reports, and suggests fixes. Includes integration with popular development frameworks.",
    image: "/security-auditor-interface.png",
    technologies: ["Python", "Solidity", "Slither", "Mythril", "React", "FastAPI"],
    metrics: {
      contracts: "1,000+",
      vulnerabilities: "5,000+",
      users: "500+",
    },
    links: {
      github: "https://github.com/oleh-lekh/smart-contract-auditor",
      live: "https://auditor.security.tools",
    },
    status: "Live",
    year: "2023",
  },
  {
    id: 6,
    title: "GameFi Token Economy",
    category: "nft",
    description: "Play-to-earn gaming ecosystem with NFT rewards",
    longDescription:
      "A comprehensive GameFi platform featuring play-to-earn mechanics, NFT character progression, marketplace integration, and tokenized rewards. Includes staking mechanisms and governance features.",
    image: "/gamefi-platform-screenshot.png",
    technologies: ["Solidity", "Unity", "React", "Node.js", "IPFS", "Polygon"],
    metrics: {
      players: "25,000+",
      nfts: "50K+",
      rewards: "$2M+",
    },
    links: {
      github: "https://github.com/oleh-lekh/gamefi-platform",
      live: "https://play.gamefi.world",
    },
    status: "Live",
    year: "2023",
  },
]

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const filteredProjects =
    selectedCategory === "all" ? projects : projects.filter((project) => project.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Project <span className="text-primary">Portfolio</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A showcase of innovative blockchain solutions, from DeFi protocols to NFT marketplaces and enterprise
            applications
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up">
            {projectCategories.map((category) => {
              const IconComponent = category.icon
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`transition-all duration-300 ${
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "hover:bg-primary/10 hover:border-primary/50"
                  }`}
                >
                  <IconComponent className="mr-2 h-4 w-4" />
                  {category.label}
                </Button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={project.id}
                className={`group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 animate-fade-in-up ${
                  hoveredProject === project.id ? "scale-105" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant="secondary"
                      className={`${
                        project.status === "Live" ? "bg-chart-1 text-white" : "bg-accent text-accent-foreground"
                      }`}
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                      {project.year}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {hoveredProject === project.id ? project.longDescription : project.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="secondary" className="text-xs">
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className="space-y-1">
                        <div className="text-sm font-semibold text-primary">{value}</div>
                        <div className="text-xs text-muted-foreground capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline" className="flex-1 group/btn bg-transparent" asChild>
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-12 transition-transform" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" className="flex-1 group/btn" asChild>
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                        Live
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4">Project Impact</h2>
            <p className="text-muted-foreground">Cumulative metrics across all blockchain projects</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Card className="text-center p-6 animate-fade-in-up">
              <DollarSign className="h-12 w-12 text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold text-primary mb-2">$175M+</div>
              <div className="text-muted-foreground">Total Value Locked</div>
            </Card>

            <Card className="text-center p-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <Users className="h-12 w-12 text-accent mx-auto mb-4" />
              <div className="text-3xl font-bold text-accent mb-2">140K+</div>
              <div className="text-muted-foreground">Active Users</div>
            </Card>

            <Card className="text-center p-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <Calendar className="h-12 w-12 text-chart-1 mx-auto mb-4" />
              <div className="text-3xl font-bold text-chart-1 mb-2">12M+</div>
              <div className="text-muted-foreground">Transactions</div>
            </Card>

            <Card className="text-center p-6 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Shield className="h-12 w-12 text-chart-2 mx-auto mb-4" />
              <div className="text-3xl font-bold text-chart-2 mb-2">100%</div>
              <div className="text-muted-foreground">Security Record</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Something Amazing?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's collaborate on your next blockchain project. From concept to deployment, I'll help bring your Web3
            vision to life.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
            <a href="/contact">
              Start a Project
              <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </Button>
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
