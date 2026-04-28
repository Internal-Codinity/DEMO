import type { TechDataType, Edge, Trail, MoneyFlow } from "./types"
import { techData as baseData } from "./tech-data"

// Add enhanced data to the base data
const enhancedTechData: TechDataType = {
  nodes: baseData.nodes.map((node) => {
    // Add attributes to nodes based on their type and other properties
    let attributes = {}

    switch (node.type) {
      case "tech":
        attributes = {
          learning_curve: Math.floor(Math.random() * 7) + 2, // 2-8
          maturity_index: Math.floor(Math.random() * 40) + 60, // 60-100
          trend_score: Math.floor(Math.random() * 30) + 60, // 60-90
          avg_salary_usd: 80000 + Math.floor(Math.random() * 60000), // 80k-140k
          job_postings: 5000 + Math.floor(Math.random() * 95000), // 5k-100k
          github_stars: 10000 + Math.floor(Math.random() * 190000), // 10k-200k
          npm_downloads_monthly: 500000 + Math.floor(Math.random() * 9500000), // 500k-10M
          so_questions: 5000 + Math.floor(Math.random() * 95000), // 5k-100k
          used_by: ["Google", "Microsoft", "Amazon", "Meta"].slice(0, Math.floor(Math.random() * 4) + 1),
          research_papers: Math.floor(Math.random() * 100),
          community_projects: 1000 + Math.floor(Math.random() * 39000), // 1k-40k
        }
        break
      case "career":
        attributes = {
          avg_salary_usd: 90000 + Math.floor(Math.random() * 60000), // 90k-150k
          job_postings: 10000 + Math.floor(Math.random() * 90000), // 10k-100k
          trend_score: Math.floor(Math.random() * 30) + 60, // 60-90
          learning_curve: Math.floor(Math.random() * 5) + 3, // 3-7
        }
        break
      case "field":
        attributes = {
          research_papers: 1000 + Math.floor(Math.random() * 9000), // 1k-10k
          trend_score: Math.floor(Math.random() * 30) + 60, // 60-90
          maturity_index: Math.floor(Math.random() * 30) + 70, // 70-100
          avg_salary_usd: 100000 + Math.floor(Math.random() * 50000), // 100k-150k
        }
        break
      case "resource":
        attributes = {
          trend_score: Math.floor(Math.random() * 40) + 50, // 50-90
          learning_curve: Math.floor(Math.random() * 5) + 2, // 2-6
        }
        break
      default:
        attributes = {}
    }

    return {
      ...node,
      attributes: {
        ...attributes,
        ...(node.attributes || {}),
      },
    }
  }),

  // Add explicit edges
  edges: [
    // Core to fields
    { source: "cs", target: "ai", type: "parent_child", weight: 1 },
    { source: "cs", target: "web", type: "parent_child", weight: 1 },
    { source: "cs", target: "cybersecurity", type: "parent_child", weight: 1 },
    { source: "cs", target: "gamedev", type: "parent_child", weight: 1 },
    { source: "cs", target: "iot", type: "parent_child", weight: 1 },
    { source: "cs", target: "datascience", type: "parent_child", weight: 1 },
    { source: "cs", target: "devops", type: "parent_child", weight: 1 },

    // AI field to techs
    { source: "ai", target: "ml", type: "parent_child", weight: 1 },
    { source: "ai", target: "nlp", type: "parent_child", weight: 1 },
    { source: "ai", target: "cv", type: "parent_child", weight: 1 },
    { source: "ai", target: "rl", type: "parent_child", weight: 1 },

    // Web field to techs
    { source: "web", target: "frontend", type: "parent_child", weight: 1 },
    { source: "web", target: "backend", type: "parent_child", weight: 1 },
    { source: "web", target: "fullstack", type: "parent_child", weight: 1 },

    // Frontend to frameworks
    { source: "frontend", target: "react", type: "parent_child", weight: 1 },
    { source: "frontend", target: "vue", type: "parent_child", weight: 1 },
    { source: "frontend", target: "angular", type: "parent_child", weight: 1 },

    // Backend to technologies
    { source: "backend", target: "nodejs", type: "parent_child", weight: 1 },
    { source: "backend", target: "python_backend", type: "parent_child", weight: 1 },
    { source: "backend", target: "java_backend", type: "parent_child", weight: 1 },

    // Special relationships
    { source: "react", target: "vue", type: "inspired_by", weight: 0.7 },
    { source: "angular", target: "react", type: "commonly_used_with", weight: 0.5 },
    { source: "nodejs", target: "react", type: "commonly_used_with", weight: 0.9 },
    { source: "ml", target: "python_backend", type: "commonly_used_with", weight: 0.8 },
    { source: "datascience", target: "ml", type: "commonly_used_with", weight: 0.9 },

    // Corporate backing
    { source: "react", target: "frontend", type: "corporate_backed", weight: 0.9, label: "Meta" },
    { source: "angular", target: "frontend", type: "corporate_backed", weight: 0.9, label: "Google" },
    { source: "vue", target: "frontend", type: "corporate_backed", weight: 0.5, label: "Community" },
  ] as Edge[],

  // Add career trails
  trails: [
    {
      trail_id: "web_to_ai_engineer",
      name: "From Frontend Dev to AI Engineer",
      path: ["frontend", "react", "nodejs", "python_backend", "ml", "cv"],
      estimated_time_months: 9,
      estimated_cost_usd: 1000,
      milestone_certificates: ["React Developer", "Python for Data Science", "TensorFlow Developer"],
      description: "A career path for web developers looking to transition into AI engineering roles.",
    },
    {
      trail_id: "security_specialist",
      name: "Cybersecurity Specialist Path",
      path: ["network_security", "app_security", "cryptography"],
      estimated_time_months: 6,
      estimated_cost_usd: 1500,
      milestone_certificates: ["CompTIA Security+", "CISSP", "CEH"],
      description:
        "Become a cybersecurity specialist with expertise in network security, application security, and cryptography.",
    },
  ] as Trail[],

  // Add money flows
  moneyFlows: [
    {
      source: "vc_funding",
      target: "ai",
      amount_usd: 2200000000,
      year: 2024,
      investors: ["Sequoia", "Andreessen Horowitz"],
    },
    {
      source: "vc_funding",
      target: "web",
      amount_usd: 1500000000,
      year: 2024,
      investors: ["Y Combinator", "Accel"],
    },
    {
      source: "vc_funding",
      target: "cybersecurity",
      amount_usd: 1800000000,
      year: 2024,
      investors: ["Insight Partners", "Lightspeed"],
    },
  ] as MoneyFlow[],
}

export { enhancedTechData }
