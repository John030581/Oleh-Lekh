import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Calendar, MapPin, Building, GraduationCap, Award, Code, Briefcase } from "lucide-react"

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Professional <span className="text-primary">Resume</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
            6+ years of blockchain development experience with a proven track record of delivering secure, scalable Web3
            solutions
          </p>

          {/* <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
            <Download className="mr-2 h-5 w-5 group-hover:translate-y-0.5 transition-transform" />
            Download PDF Resume
          </Button> */}

          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground group"
            asChild
          >
            <a
              // href="/Oleh_lekh_CV.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="mr-2 h-5 w-5 group-hover:translate-y-0.5 transition-transform" />
              Download PDF Resume
            </a>
          </Button>
        </div>
      </section>

      {/* Professional Summary */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Briefcase className="h-6 w-6 text-primary" />
                Professional Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Senior Blockchain Developer with 6+ years of
                experience in designing and deploying smart
                contracts, decentralized applications (dApps),
                and blockchain protocols. Proven expertise in
                Solidity, Rust, DeFi, NFT development, and Web3
                integration, with a strong focus on security,
                scalability, and gas optimization. Passionate
                about building trustless systems, DAOs, and
                cross-chain solutions, OpenAI APIs integration to
                drive the future of decentralized technology.
                Whether you're building on-chain tools or off-chain intelligence, I aim to transform your ideas
                into powerful, user-ready products. I believe in
                the Win-Win Law: your success is my success.
                Let's build something extraordinary together!
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4">Professional Experience</h2>
            <p className="text-muted-foreground">A timeline of my career progression in blockchain development</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>

            {/* Experience Items */}
            <div className="space-y-8">
              {/* Senior Blockchain Developer */}
              <div className="relative flex items-start gap-6 animate-slide-in-right">
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center border-4 border-background shadow-lg">
                  <Code className="h-8 w-8 text-primary-foreground" />
                </div>
                <Card className="flex-1 hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <CardTitle className="text-xl">Senior Blockchain Developer</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        2024 - Present
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building className="h-4 w-4" />
                      <span>Fiverr</span>
                      <MapPin className="h-4 w-4 ml-2" />
                      <span>Remote</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-muted-foreground mb-4">
                      <li>• Developed projects across Solana, Ethereum chains including
                        DEXs, DeFi platforms, and launchpads.</li>
                      <li>• Successfully launched a Pumpfun-like launchpad on Solana networks.</li>
                      <li>• Optimized gas costs by 40% through advanced Solidity techniques</li>
                      <li>• Developed various gaming applications such as raffles, betting, coin
                        flips, spins, and lotteries</li>
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Solidity</Badge>
                      <Badge variant="secondary">Solana</Badge>
                      <Badge variant="secondary">Rust</Badge>
                      <Badge variant="secondary">Hardhat</Badge>
                      <Badge variant="secondary">OpenZeppelin</Badge>
                      <Badge variant="secondary">Chainlink</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Blockchain Developer */}
              <div
                className="relative flex items-start gap-6 animate-slide-in-right"
                style={{ animationDelay: "0.2s" }}
              >
                <div className="flex-shrink-0 w-16 h-16 bg-accent rounded-full flex items-center justify-center border-4 border-background shadow-lg">
                  <Code className="h-8 w-8 text-accent-foreground" />
                </div>
                <Card className="flex-1 hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <CardTitle className="text-xl">Cryptocurrency and DeFi Specialist</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        2022 - 2024
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building className="h-4 w-4" />
                      <span>JB Tech</span>
                      <MapPin className="h-4 w-4 ml-2" />
                      <span>Kyiv, UA</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-muted-foreground mb-4">
                      <li>• Developed NFT marketplace with 10,000+ active users</li>
                      <li>• Built cross-chain bridge supporting Ethereum and Solana</li>
                      <li>• Implemented automated testing suite with 95% code coverage</li>
                      <li>• Collaborated with frontend team on Web3 wallet integration</li>
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Solidity</Badge>
                      <Badge variant="secondary">Web3.js</Badge>
                      <Badge variant="secondary">React</Badge>
                      <Badge variant="secondary">IPFS</Badge>
                      <Badge variant="secondary">Layerzero</Badge>
                      <Badge variant="secondary">Phantom</Badge>
                      <Badge variant="secondary">MetaMask</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Full Stack Developer */}
              <div
                className="relative flex items-start gap-6 animate-slide-in-right"
                style={{ animationDelay: "0.4s" }}
              >
                <div className="flex-shrink-0 w-16 h-16 bg-chart-1 rounded-full flex items-center justify-center border-4 border-background shadow-lg">
                  <Code className="h-8 w-8 text-white" />
                </div>
                <Card className="flex-1 hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <CardTitle className="text-xl">Full Stack Developer</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        2020 - 2022
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building className="h-4 w-4" />
                      <span>Freelancer</span>
                      <MapPin className="h-4 w-4 ml-2" />
                      <span>Remote</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-muted-foreground mb-4">
                      <li>• Transitioned from traditional web development to blockchain</li>
                      <li>• Built scalable web applications serving 100,000+ users</li>
                      <li>• Implemented RESTful APIs and microservices architecture</li>
                      <li>• Started learning Solidity and smart contract development</li>
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">JavaScript</Badge>
                      <Badge variant="secondary">Node.js</Badge>
                      <Badge variant="secondary">React</Badge>
                      <Badge variant="secondary">Rust</Badge>
                      <Badge variant="secondary">MongoDB</Badge>
                      <Badge variant="secondary">PostgreSQL</Badge>
                      <Badge variant="secondary">Docker</Badge>
                      <Badge variant="secondary">AWS</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <Card className="animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg">Bachelor of Science in Computer Application</h3>
                  <p className="text-muted-foreground">Mariupol University</p>
                  <p className="text-sm text-muted-foreground">2015 - 2018</p>
                  <p className="text-sm mt-2">
                    Specialized in algorithms, data structures, and software engineering. Thesis on "Blockchain
                    Applications in Supply Chain Management"
                  </p>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold">Relevant Coursework</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="outline">Cryptography</Badge>
                    <Badge variant="outline">Distributed Systems</Badge>
                    <Badge variant="outline">Database Design</Badge>
                    <Badge variant="outline">Software Engineering</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-6 w-6 text-accent" />
                  Certifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">Certified Ethereum Developer</h4>
                      <p className="text-sm text-muted-foreground">Ethereum Foundation • 2021</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">Certified Solana Developer</h4>
                      <p className="text-sm text-muted-foreground">ConsenSys Academy • 2023</p>
                    </div>
                  </div>

                  {/* <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-chart-1 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">DeFi Developer Certification</h4>
                      <p className="text-sm text-muted-foreground">DeFi Alliance • 2023</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-chart-2 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">AWS Solutions Architect</h4>
                      <p className="text-sm text-muted-foreground">Amazon Web Services • 2020</p>
                    </div>
                  </div> */}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technical Skills Summary */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="animate-fade-in-up">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Technical Skills Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Blockchain</h3>
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary">Solidity</Badge>
                      <Badge variant="secondary">Rust</Badge>
                      <Badge variant="secondary">Web3.js</Badge>
                      <Badge variant="secondary">Ethers.js</Badge>
                      <Badge variant="secondary">Hardhat</Badge>
                      <Badge variant="secondary">Truffle</Badge>
                      <Badge variant="secondary">OpenZeppelin</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-accent">Frontend</h3>
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary">React</Badge>
                      <Badge variant="secondary">Next.js</Badge>
                      <Badge variant="secondary">TypeScript</Badge>
                      <Badge variant="secondary">Tailwind CSS</Badge>
                      <Badge variant="secondary">Wagmi</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-chart-1">Backend & Tools</h3>
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary">Node.js</Badge>
                      <Badge variant="secondary">PostgreSQL</Badge>
                      <Badge variant="secondary">Docker</Badge>
                      <Badge variant="secondary">AWS</Badge>
                      <Badge variant="secondary">Git</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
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
