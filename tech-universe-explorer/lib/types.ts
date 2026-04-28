export interface Resource {
  courses?: string[]
  books?: string[]
  github?: string[]
}

export interface NodeAttributes {
  learning_curve?: number // 1-10 scale
  maturity_index?: number // 0-100 scale
  trend_score?: number // 0-100 scale
  avg_salary_usd?: number
  job_postings?: number
  github_stars?: number
  npm_downloads_monthly?: number
  so_questions?: number
  used_by?: string[]
  research_papers?: number
  community_projects?: number
  influencers?: string[]
  substack_articles?: number
  youtube_videos?: number
  books?: string[]
  certifications?: string[]
  domains_used_in?: string[]
  government_funding_usd?: number
  hot_tools?: string[]
  notable_breaches?: string[]
  conferences?: string[]
  complexity_index?: number // 1-10 scale
}

export interface Node {
  id: string
  label: string
  type:
    | "core"
    | "field"
    | "career"
    | "tech"
    | "resource"
    | "language"
    | "framework"
    | "concept"
    | "algorithm"
    | "tool"
    | "standard"
    | "certification"
    | "influencer"
    | "institution"
    | "book"
  category?: string
  parents?: string[]
  children?: string[]
  description?: string
  resources?: Resource
  careers?: string[]
  influencers?: string[]
  avg_salary?: string
  tags?: string[]
  launched?: string
  icon?: string
  attributes?: NodeAttributes
  subfields?: string[]
}

export interface Edge {
  source: string
  target: string
  type:
    | "belongs_to"
    | "inspired_by"
    | "commonly_used_with"
    | "evolved_into"
    | "researched_in"
    | "corporate_backed"
    | "parent_child"
  weight?: number
  label?: string
  connection_tags?: string[]
}

export interface Trail {
  trail_id: string
  name: string
  path: string[]
  estimated_time_months: number
  estimated_cost_usd: number
  milestone_certificates?: string[]
  description?: string
}

export interface MoneyFlow {
  source: string
  target: string
  amount_usd: number
  year: number
  investors?: string[]
}

export interface TechDataType {
  nodes: Node[]
  edges?: Edge[]
  trails?: Trail[]
  moneyFlows?: MoneyFlow[]
}
