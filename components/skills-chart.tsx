"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const skills = [
  { name: "Solidity/Rust", level: 100, color: "bg-chart-1" },
  { name: "Web3.js/Ethers.js", level: 100, color: "bg-chart-2" },
  { name: "React/Next.js", level: 100, color: "bg-chart-3" },
  { name: "Node.js", level: 100, color: "bg-chart-4" },
  { name: "Smart Contract Security", level: 100, color: "bg-chart-5" },
  { name: "DeFi Protocols", level: 100, color: "bg-primary" },
  { name: "Trading Bot", level: 100, color: "bg-primary" },
]

export function SkillsChart() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Technical Expertise</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {skills.map((skill, index) => (
          <div key={skill.name} className="space-y-2" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex justify-between items-center">
              <span className="font-medium text-foreground">{skill.name}</span>
              <span className="text-sm text-muted-foreground">{skill.level}%</span>
            </div>
            <Progress value={skill.level} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
