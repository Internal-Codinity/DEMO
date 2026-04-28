export type ModerationAction = "approve" | "reject" | "flag" | "block" | "warn" | "ban"

export type ReportReason = "spam" | "harassment" | "inappropriate" | "copyright" | "misinformation" | "other"

export interface ModerationReport {
  id: string
  type: "post" | "comment" | "user"
  contentId: string
  reporterId: string
  reason: ReportReason
  description: string
  status: "pending" | "approved" | "rejected"
  createdAt: Date
  resolvedAt?: Date
  resolvedBy?: string
  content: {
    title?: string
    text?: string
    excerpt?: string
    author: string
  }
}

export interface AutoModerationRule {
  id: string
  name: string
  description: string
  enabled: boolean
  trigger: "keyword" | "pattern" | "user_behavior" | "content_length"
  conditions: string[]
  action: ModerationAction
  severity: "low" | "medium" | "high"
}

export interface ModerationLog {
  id: string
  action: ModerationAction
  targetType: "post" | "comment" | "user"
  targetId: string
  moderatorId: string
  reason: string
  timestamp: Date
  automated: boolean
}

export const moderationActions: ModerationAction[] = ["approve", "reject", "flag", "block", "warn", "ban"]

export const reportReasons: ReportReason[] = [
  "spam",
  "harassment",
  "inappropriate",
  "copyright",
  "misinformation",
  "other",
]

export function createModerationReport(
  type: "post" | "comment" | "user",
  contentId: string,
  reporterId: string,
  reason: ReportReason,
  description: string,
): ModerationReport {
  return {
    id: Date.now().toString(),
    type,
    contentId,
    reporterId,
    reason,
    description,
    status: "pending",
    createdAt: new Date(),
    content: {
      author: "unknown",
      text: "Content preview not available",
    },
  }
}

export function autoModerate(content: string, rules: AutoModerationRule[]): ModerationAction | null {
  for (const rule of rules.filter((r) => r.enabled)) {
    if (rule.trigger === "keyword") {
      const hasKeyword = rule.conditions.some((keyword) => content.toLowerCase().includes(keyword.toLowerCase()))
      if (hasKeyword) {
        return rule.action
      }
    }
  }
  return null
}

export function getModerationStats(reports: ModerationReport[]) {
  const pending = reports.filter((r) => r.status === "pending").length
  const approved = reports.filter((r) => r.status === "approved").length
  const rejected = reports.filter((r) => r.status === "rejected").length

  return {
    total: reports.length,
    pending,
    approved,
    rejected,
    resolutionRate: reports.length > 0 ? ((approved + rejected) / reports.length) * 100 : 0,
  }
}
