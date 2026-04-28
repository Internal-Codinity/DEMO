"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Globe, MapPin, TrendingUp, Users, Building } from "lucide-react"
import type { Node } from "@/lib/types"

interface CountrySpecificOverlayProps {
  nodes: Node[]
}

interface CountryData {
  code: string
  name: string
  flag: string
  region: string
  techHubCities: string[]
  averageSalaries: Record<string, number>
  jobDemand: Record<string, number>
  techAdoption: Record<string, number>
  startupEcosystem: {
    totalStartups: number
    unicorns: number
    totalFunding: number
    topIndustries: string[]
  }
  education: {
    topUniversities: string[]
    techGraduates: number
    bootcamps: number
  }
  marketInsights: {
    gdpTech: number
    digitalReadiness: number
    innovationIndex: number
  }
  regulations: {
    dataPrivacy: string
    techFriendly: number
    visaSupport: boolean
  }
}

export function CountrySpecificOverlay({ nodes }: CountrySpecificOverlayProps) {
  const [selectedCountry, setSelectedCountry] = useState<string>("US")
  const [selectedTech, setSelectedTech] = useState<string>("")
  const [countryData, setCountryData] = useState<Record<string, CountryData>>({})
  const [isLoading, setIsLoading] = useState(true)

  // Generate mock country data
  useEffect(() => {
    const techNodes = nodes.filter(
      (node) => node.type === "tech" || node.type === "language" || node.type === "framework" || node.type === "tool",
    )

    const countries: Record<string, CountryData> = {
      US: {
        code: "US",
        name: "United States",
        flag: "🇺🇸",
        region: "North America",
        techHubCities: ["San Francisco", "Seattle", "New York", "Austin", "Boston"],
        averageSalaries: {},
        jobDemand: {},
        techAdoption: {},
        startupEcosystem: {
          totalStartups: 75000,
          unicorns: 650,
          totalFunding: 329000000000,
          topIndustries: ["FinTech", "HealthTech", "AI/ML", "E-commerce", "SaaS"],
        },
        education: {
          topUniversities: ["MIT", "Stanford", "Carnegie Mellon", "UC Berkeley", "Harvard"],
          techGraduates: 65000,
          bootcamps: 450,
        },
        marketInsights: {
          gdpTech: 1800000000000,
          digitalReadiness: 92,
          innovationIndex: 95,
        },
        regulations: {
          dataPrivacy: "State-level (CCPA, etc.)",
          techFriendly: 85,
          visaSupport: true,
        },
      },
      GB: {
        code: "GB",
        name: "United Kingdom",
        flag: "🇬🇧",
        region: "Europe",
        techHubCities: ["London", "Cambridge", "Edinburgh", "Manchester", "Bristol"],
        averageSalaries: {},
        jobDemand: {},
        techAdoption: {},
        startupEcosystem: {
          totalStartups: 12000,
          unicorns: 45,
          totalFunding: 15000000000,
          topIndustries: ["FinTech", "HealthTech", "AI/ML", "GreenTech", "EdTech"],
        },
        education: {
          topUniversities: ["Cambridge", "Oxford", "Imperial College", "UCL", "Edinburgh"],
          techGraduates: 25000,
          bootcamps: 120,
        },
        marketInsights: {
          gdpTech: 180000000000,
          digitalReadiness: 88,
          innovationIndex: 87,
        },
        regulations: {
          dataPrivacy: "GDPR + UK GDPR",
          techFriendly: 82,
          visaSupport: true,
        },
      },
      DE: {
        code: "DE",
        name: "Germany",
        flag: "🇩🇪",
        region: "Europe",
        techHubCities: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne"],
        averageSalaries: {},
        jobDemand: {},
        techAdoption: {},
        startupEcosystem: {
          totalStartups: 8500,
          unicorns: 25,
          totalFunding: 8500000000,
          topIndustries: ["FinTech", "Mobility", "HealthTech", "Enterprise Software", "GreenTech"],
        },
        education: {
          topUniversities: ["TU Munich", "TU Berlin", "RWTH Aachen", "KIT", "TU Dresden"],
          techGraduates: 35000,
          bootcamps: 85,
        },
        marketInsights: {
          gdpTech: 165000000000,
          digitalReadiness: 85,
          innovationIndex: 84,
        },
        regulations: {
          dataPrivacy: "GDPR",
          techFriendly: 78,
          visaSupport: true,
        },
      },
      IN: {
        code: "IN",
        name: "India",
        flag: "🇮🇳",
        region: "Asia",
        techHubCities: ["Bangalore", "Hyderabad", "Pune", "Chennai", "Mumbai"],
        averageSalaries: {},
        jobDemand: {},
        techAdoption: {},
        startupEcosystem: {
          totalStartups: 55000,
          unicorns: 105,
          totalFunding: 35000000000,
          topIndustries: ["FinTech", "E-commerce", "EdTech", "HealthTech", "Enterprise Software"],
        },
        education: {
          topUniversities: ["IIT Bombay", "IIT Delhi", "IIT Madras", "IISc Bangalore", "IIT Kanpur"],
          techGraduates: 150000,
          bootcamps: 200,
        },
        marketInsights: {
          gdpTech: 245000000000,
          digitalReadiness: 72,
          innovationIndex: 68,
        },
        regulations: {
          dataPrivacy: "Personal Data Protection Bill",
          techFriendly: 75,
          visaSupport: false,
        },
      },
      CN: {
        code: "CN",
        name: "China",
        flag: "🇨🇳",
        region: "Asia",
        techHubCities: ["Shenzhen", "Beijing", "Shanghai", "Hangzhou", "Guangzhou"],
        averageSalaries: {},
        jobDemand: {},
        techAdoption: {},
        startupEcosystem: {
          totalStartups: 45000,
          unicorns: 170,
          totalFunding: 85000000000,
          topIndustries: ["E-commerce", "FinTech", "AI/ML", "Gaming", "Hardware"],
        },
        education: {
          topUniversities: ["Tsinghua", "Peking University", "Fudan", "Shanghai Jiao Tong", "Zhejiang"],
          techGraduates: 200000,
          bootcamps: 150,
        },
        marketInsights: {
          gdpTech: 890000000000,
          digitalReadiness: 78,
          innovationIndex: 82,
        },
        regulations: {
          dataPrivacy: "Cybersecurity Law + PIPL",
          techFriendly: 70,
          visaSupport: false,
        },
      },
      CA: {
        code: "CA",
        name: "Canada",
        flag: "🇨🇦",
        region: "North America",
        techHubCities: ["Toronto", "Vancouver", "Montreal", "Ottawa", "Calgary"],
        averageSalaries: {},
        jobDemand: {},
        techAdoption: {},
        startupEcosystem: {
          totalStartups: 6500,
          unicorns: 15,
          totalFunding: 8000000000,
          topIndustries: ["FinTech", "HealthTech", "AI/ML", "GreenTech", "Gaming"],
        },
        education: {
          topUniversities: ["University of Toronto", "UBC", "McGill", "Waterloo", "Alberta"],
          techGraduates: 18000,
          bootcamps: 65,
        },
        marketInsights: {
          gdpTech: 85000000000,
          digitalReadiness: 89,
          innovationIndex: 86,
        },
        regulations: {
          dataPrivacy: "PIPEDA + Provincial laws",
          techFriendly: 88,
          visaSupport: true,
        },
      },
      AU: {
        code: "AU",
        name: "Australia",
        flag: "🇦🇺",
        region: "Oceania",
        techHubCities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
        averageSalaries: {},
        jobDemand: {},
        techAdoption: {},
        startupEcosystem: {
          totalStartups: 3500,
          unicorns: 8,
          totalFunding: 3500000000,
          topIndustries: ["FinTech", "HealthTech", "AgTech", "Mining Tech", "EdTech"],
        },
        education: {
          topUniversities: ["ANU", "University of Melbourne", "University of Sydney", "UNSW", "Monash"],
          techGraduates: 12000,
          bootcamps: 45,
        },
        marketInsights: {
          gdpTech: 65000000000,
          digitalReadiness: 86,
          innovationIndex: 83,
        },
        regulations: {
          dataPrivacy: "Privacy Act 1988",
          techFriendly: 84,
          visaSupport: true,
        },
      },
      SG: {
        code: "SG",
        name: "Singapore",
        flag: "🇸🇬",
        region: "Asia",
        techHubCities: ["Singapore"],
        averageSalaries: {},
        jobDemand: {},
        techAdoption: {},
        startupEcosystem: {
          totalStartups: 4200,
          unicorns: 12,
          totalFunding: 8500000000,
          topIndustries: ["FinTech", "HealthTech", "LogisticsTech", "PropTech", "GovTech"],
        },
        education: {
          topUniversities: ["NUS", "NTU", "SMU", "SUTD", "SIT"],
          techGraduates: 8000,
          bootcamps: 25,
        },
        marketInsights: {
          gdpTech: 45000000000,
          digitalReadiness: 94,
          innovationIndex: 91,
        },
        regulations: {
          dataPrivacy: "PDPA",
          techFriendly: 95,
          visaSupport: true,
        },
      },
    }

    // Generate salary, demand, and adoption data for each country and technology
    Object.keys(countries).forEach((countryCode) => {
      const country = countries[countryCode]

      techNodes.forEach((node) => {
        // Base salary from node attributes, adjusted by country
        const baseSalary = node.attributes?.avg_salary_usd || 75000
        let countryMultiplier = 1

        switch (countryCode) {
          case "US":
            countryMultiplier = 1.2
            break
          case "GB":
            countryMultiplier = 0.9
            break
          case "DE":
            countryMultiplier = 0.85
            break
          case "IN":
            countryMultiplier = 0.25
            break
          case "CN":
            countryMultiplier = 0.4
            break
          case "CA":
            countryMultiplier = 0.95
            break
          case "AU":
            countryMultiplier = 1.0
            break
          case "SG":
            countryMultiplier = 1.1
            break
        }

        country.averageSalaries[node.label] = Math.round(baseSalary * countryMultiplier)

        // Job demand (0-100 scale)
        const baseDemand = node.attributes?.job_demand_index || 50
        const demandVariation = (Math.random() - 0.5) * 20
        country.jobDemand[node.label] = Math.max(0, Math.min(100, baseDemand + demandVariation))

        // Tech adoption (0-100 scale)
        const baseAdoption = node.attributes?.trend_score || 50
        const adoptionVariation = (Math.random() - 0.5) * 30
        country.techAdoption[node.label] = Math.max(0, Math.min(100, baseAdoption + adoptionVariation))
      })
    })

    setCountryData(countries)
    setIsLoading(false)
  }, [nodes])

  // Get current country data
  const currentCountry = countryData[selectedCountry]

  // Get tech nodes for selection
  const techNodes = nodes.filter(
    (node) => node.type === "tech" || node.type === "language" || node.type === "framework" || node.type === "tool",
  )

  // Format currency
  const formatCurrency = (amount: number, country: string) => {
    const currencies: Record<string, string> = {
      US: "USD",
      GB: "GBP",
      DE: "EUR",
      IN: "INR",
      CN: "CNY",
      CA: "CAD",
      AU: "AUD",
      SG: "SGD",
    }

    const currency = currencies[country] || "USD"

    if (currency === "INR") {
      return `₹${(amount * 83).toLocaleString()}`
    } else if (currency === "CNY") {
      return `¥${(amount * 7.2).toLocaleString()}`
    } else if (currency === "EUR") {
      return `€${(amount * 0.85).toLocaleString()}`
    } else if (currency === "GBP") {
      return `£${(amount * 0.79).toLocaleString()}`
    } else if (currency === "CAD") {
      return `C$${(amount * 1.35).toLocaleString()}`
    } else if (currency === "AUD") {
      return `A$${(amount * 1.5).toLocaleString()}`
    } else if (currency === "SGD") {
      return `S$${(amount * 1.35).toLocaleString()}`
    } else {
      return `$${amount.toLocaleString()}`
    }
  }

  // Format large numbers
  const formatLargeNumber = (num: number) => {
    if (num >= 1000000000) {
      return `${(num / 1000000000).toFixed(1)}B`
    } else if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`
    }
    return num.toString()
  }

  if (isLoading || !currentCountry) {
    return (
      <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Country-Specific Tech Insights
          </CardTitle>
          <CardDescription>Loading country data...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-24 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full border-primary/10 bg-gradient-to-b from-background to-background/50 shadow-glow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Country-Specific Tech Insights</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent>
                {Object.values(countryData).map((country) => (
                  <SelectItem key={country.code} value={country.code}>
                    <span className="flex items-center gap-2">
                      <span>{country.flag}</span>
                      <span>{country.name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <CardDescription>
          Explore technology trends, salaries, and opportunities in {currentCountry.flag} {currentCountry.name}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="salaries">Salaries</TabsTrigger>
            <TabsTrigger value="demand">Job Demand</TabsTrigger>
            <TabsTrigger value="ecosystem">Ecosystem</TabsTrigger>
            <TabsTrigger value="regulations">Regulations</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-500">
                  {formatLargeNumber(currentCountry.startupEcosystem.totalStartups)}
                </div>
                <div className="text-sm text-muted-foreground">Total Startups</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-500">{currentCountry.startupEcosystem.unicorns}</div>
                <div className="text-sm text-muted-foreground">Unicorns</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-green-500">
                  {formatLargeNumber(currentCountry.education.techGraduates)}
                </div>
                <div className="text-sm text-muted-foreground">Tech Graduates/Year</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-amber-500">{currentCountry.marketInsights.innovationIndex}</div>
                <div className="text-sm text-muted-foreground">Innovation Index</div>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Tech Hub Cities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {currentCountry.techHubCities.map((city) => (
                    <Badge key={city} variant="outline">
                      {city}
                    </Badge>
                  ))}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  Top Industries
                </h3>
                <div className="flex flex-wrap gap-2">
                  {currentCountry.startupEcosystem.topIndustries.map((industry) => (
                    <Badge key={industry} variant="secondary">
                      {industry}
                    </Badge>
                  ))}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4">Top Universities</h3>
                <div className="space-y-2">
                  {currentCountry.education.topUniversities.slice(0, 5).map((university, index) => (
                    <div key={university} className="flex items-center gap-2">
                      <span className="text-sm font-medium text-primary">#{index + 1}</span>
                      <span className="text-sm">{university}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4">Market Insights</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Digital Readiness</span>
                    <div className="flex items-center gap-2">
                      <Progress value={currentCountry.marketInsights.digitalReadiness} className="w-20" />
                      <span className="text-sm font-medium">{currentCountry.marketInsights.digitalReadiness}%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tech GDP</span>
                    <span className="text-sm font-medium">
                      ${formatLargeNumber(currentCountry.marketInsights.gdpTech)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Funding</span>
                    <span className="text-sm font-medium">
                      ${formatLargeNumber(currentCountry.startupEcosystem.totalFunding)}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="salaries" className="space-y-6">
            <div className="flex items-center gap-4 mb-4">
              <Select value={selectedTech} onValueChange={setSelectedTech}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select technology" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Technologies</SelectItem>
                  {techNodes.map((node) => (
                    <SelectItem key={node.id} value={node.label}>
                      {node.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(currentCountry.averageSalaries)
                .filter(([tech]) => !selectedTech || tech === selectedTech)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 12)
                .map(([tech, salary]) => (
                  <Card key={tech} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{tech}</h4>
                      <Badge variant="outline" className="text-xs">
                        {techNodes.find((n) => n.label === tech)?.type || "tech"}
                      </Badge>
                    </div>
                    <div className="text-2xl font-bold text-green-500 mb-1">
                      {formatCurrency(salary, selectedCountry)}
                    </div>
                    <div className="text-xs text-muted-foreground">Average annual salary</div>
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Market position</span>
                        <span>
                          {Math.round((salary / Math.max(...Object.values(currentCountry.averageSalaries))) * 100)}%
                        </span>
                      </div>
                      <Progress
                        value={(salary / Math.max(...Object.values(currentCountry.averageSalaries))) * 100}
                        className="h-1"
                      />
                    </div>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="demand" className="space-y-6">
            <div className="flex items-center gap-4 mb-4">
              <Select value={selectedTech} onValueChange={setSelectedTech}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select technology" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Technologies</SelectItem>
                  {techNodes.map((node) => (
                    <SelectItem key={node.id} value={node.label}>
                      {node.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(currentCountry.jobDemand)
                .filter(([tech]) => !selectedTech || tech === selectedTech)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 12)
                .map(([tech, demand]) => {
                  const adoption = currentCountry.techAdoption[tech] || 0
                  const salary = currentCountry.averageSalaries[tech] || 0

                  return (
                    <Card key={tech} className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{tech}</h4>
                        <Badge variant="outline" className="text-xs">
                          {techNodes.find((n) => n.label === tech)?.type || "tech"}
                        </Badge>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Job Demand</span>
                            <span className="font-medium">{Math.round(demand)}/100</span>
                          </div>
                          <Progress value={demand} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Tech Adoption</span>
                            <span className="font-medium">{Math.round(adoption)}/100</span>
                          </div>
                          <Progress value={adoption} className="h-2" />
                        </div>
                        <div className="pt-2 border-t">
                          <div className="text-sm text-muted-foreground">Avg Salary</div>
                          <div className="font-medium text-green-600">{formatCurrency(salary, selectedCountry)}</div>
                        </div>
                      </div>
                    </Card>
                  )
                })}
            </div>
          </TabsContent>

          <TabsContent value="ecosystem" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  Startup Ecosystem
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Startups</span>
                    <span className="font-medium">
                      {formatLargeNumber(currentCountry.startupEcosystem.totalStartups)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Unicorns</span>
                    <span className="font-medium">{currentCountry.startupEcosystem.unicorns}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Funding</span>
                    <span className="font-medium">
                      ${formatLargeNumber(currentCountry.startupEcosystem.totalFunding)}
                    </span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="text-sm text-muted-foreground mb-2">Top Industries</div>
                    <div className="flex flex-wrap gap-1">
                      {currentCountry.startupEcosystem.topIndustries.map((industry) => (
                        <Badge key={industry} variant="secondary" className="text-xs">
                          {industry}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Education & Talent
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tech Graduates/Year</span>
                    <span className="font-medium">{formatLargeNumber(currentCountry.education.techGraduates)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Coding Bootcamps</span>
                    <span className="font-medium">{currentCountry.education.bootcamps}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="text-sm text-muted-foreground mb-2">Top Universities</div>
                    <div className="space-y-1">
                      {currentCountry.education.topUniversities.slice(0, 3).map((university, index) => (
                        <div key={university} className="flex items-center gap-2 text-sm">
                          <span className="text-primary font-medium">#{index + 1}</span>
                          <span>{university}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Market Insights
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Digital Readiness</span>
                      <span className="font-medium">{currentCountry.marketInsights.digitalReadiness}%</span>
                    </div>
                    <Progress value={currentCountry.marketInsights.digitalReadiness} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Innovation Index</span>
                      <span className="font-medium">{currentCountry.marketInsights.innovationIndex}%</span>
                    </div>
                    <Progress value={currentCountry.marketInsights.innovationIndex} className="h-2" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tech GDP</span>
                    <span className="font-medium">${formatLargeNumber(currentCountry.marketInsights.gdpTech)}</span>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Regional Information
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Region</span>
                    <span className="font-medium">{currentCountry.region}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tech Hubs</span>
                    <span className="font-medium">{currentCountry.techHubCities.length}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="text-sm text-muted-foreground mb-2">Major Tech Cities</div>
                    <div className="flex flex-wrap gap-1">
                      {currentCountry.techHubCities.slice(0, 3).map((city) => (
                        <Badge key={city} variant="outline" className="text-xs">
                          {city}
                        </Badge>
                      ))}
                      {currentCountry.techHubCities.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{currentCountry.techHubCities.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="regulations" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4">
                <h3 className="font-semibold mb-4">Data Privacy & Compliance</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Primary Framework</div>
                    <div className="font-medium">{currentCountry.regulations.dataPrivacy}</div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Tech-Friendly Score</span>
                      <span className="font-medium">{currentCountry.regulations.techFriendly}%</span>
                    </div>
                    <Progress value={currentCountry.regulations.techFriendly} className="h-2" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Visa Support for Tech Workers</span>
                    <Badge variant={currentCountry.regulations.visaSupport ? "default" : "secondary"}>
                      {currentCountry.regulations.visaSupport ? "Available" : "Limited"}
                    </Badge>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-4">Business Environment</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 bg-muted rounded-md">
                      <div className="text-lg font-bold text-blue-500">
                        {currentCountry.marketInsights.innovationIndex}
                      </div>
                      <div className="text-xs text-muted-foreground">Innovation Rank</div>
                    </div>
                    <div className="p-3 bg-muted rounded-md">
                      <div className="text-lg font-bold text-green-500">{currentCountry.regulations.techFriendly}</div>
                      <div className="text-xs text-muted-foreground">Tech Friendly</div>
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <div className="text-sm text-muted-foreground mb-2">Key Considerations</div>
                    <ul className="text-sm space-y-1">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Strong intellectual property protection</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Government tech initiatives and support</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Access to international markets</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Regulatory compliance requirements</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-4">
              <h3 className="font-semibold mb-4">Comparison with Other Countries</h3>
              <div className="space-y-3">
                {Object.values(countryData)
                  .filter((country) => country.code !== selectedCountry)
                  .sort((a, b) => b.regulations.techFriendly - a.regulations.techFriendly)
                  .slice(0, 5)
                  .map((country) => (
                    <div key={country.code} className="flex items-center justify-between p-2 rounded-md hover:bg-muted">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{country.flag}</span>
                        <span className="font-medium">{country.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm font-medium">{country.regulations.techFriendly}%</div>
                          <div className="text-xs text-muted-foreground">Tech Friendly</div>
                        </div>
                        <Badge variant={country.regulations.visaSupport ? "default" : "secondary"} className="text-xs">
                          {country.regulations.visaSupport ? "Visa Support" : "Limited Visa"}
                        </Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
