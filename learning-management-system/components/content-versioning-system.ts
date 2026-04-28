// Feature 2: Content Versioning
interface ContentVersion {
  id: string
  contentId: string
  version: string
  title: string
  content: any
  author: string
  createdAt: Date
  status: "draft" | "review" | "published" | "archived"
  changeLog: ChangeLogEntry[]
  metadata: ContentMetadata
  parentVersion?: string
  branches: string[]
}

interface ChangeLogEntry {
  timestamp: Date
  author: string
  action: "create" | "update" | "review" | "publish" | "archive" | "branch" | "merge"
  description: string
  changes: FieldChange[]
}

interface FieldChange {
  field: string
  oldValue: any
  newValue: any
  changeType: "add" | "modify" | "delete"
}

interface ContentMetadata {
  difficulty: number
  estimatedTime: number
  skills: string[]
  prerequisites: string[]
  learningObjectives: string[]
  tags: string[]
  language: string
  format: string
}

class ContentVersioningSystem {
  private versions: Map<string, ContentVersion[]> = new Map()
  private activeVersions: Map<string, string> = new Map() // contentId -> versionId

  // Create a new version of content
  createVersion(
    contentId: string,
    versionData: Omit<ContentVersion, "id" | "createdAt" | "changeLog" | "branches">,
    parentVersionId?: string,
  ): string {
    const versionId = `${contentId}_v${Date.now()}`
    const parentVersion = parentVersionId ? this.getVersion(contentId, parentVersionId) : null

    const newVersion: ContentVersion = {
      ...versionData,
      id: versionId,
      contentId,
      createdAt: new Date(),
      changeLog: [
        {
          timestamp: new Date(),
          author: versionData.author,
          action: parentVersion ? "update" : "create",
          description: parentVersion ? "Updated content" : "Initial version",
          changes: parentVersion ? this.calculateChanges(parentVersion, versionData) : [],
        },
      ],
      parentVersion: parentVersionId,
      branches: [],
    }

    // Add to version history
    const contentVersions = this.versions.get(contentId) || []
    contentVersions.push(newVersion)
    this.versions.set(contentId, contentVersions)

    // Update parent's branches if this is a branch
    if (parentVersion) {
      parentVersion.branches.push(versionId)
    }

    return versionId
  }

  // Get specific version
  getVersion(contentId: string, versionId: string): ContentVersion | null {
    const versions = this.versions.get(contentId) || []
    return versions.find((v) => v.id === versionId) || null
  }

  // Get current active version
  getCurrentVersion(contentId: string): ContentVersion | null {
    const activeVersionId = this.activeVersions.get(contentId)
    if (!activeVersionId) {
      // Return latest published version
      return this.getLatestPublishedVersion(contentId)
    }
    return this.getVersion(contentId, activeVersionId)
  }

  // Get latest published version
  getLatestPublishedVersion(contentId: string): ContentVersion | null {
    const versions = this.versions.get(contentId) || []
    const publishedVersions = versions
      .filter((v) => v.status === "published")
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

    return publishedVersions[0] || null
  }

  // Get all versions for content
  getVersionHistory(contentId: string): ContentVersion[] {
    return (this.versions.get(contentId) || []).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  // Update version status
  updateVersionStatus(
    contentId: string,
    versionId: string,
    newStatus: ContentVersion["status"],
    author: string,
    notes?: string,
  ): boolean {
    const version = this.getVersion(contentId, versionId)
    if (!version) return false

    const oldStatus = version.status
    version.status = newStatus

    // Add to change log
    version.changeLog.push({
      timestamp: new Date(),
      author,
      action: newStatus === "published" ? "publish" : "review",
      description: notes || `Status changed from ${oldStatus} to ${newStatus}`,
      changes: [
        {
          field: "status",
          oldValue: oldStatus,
          newValue: newStatus,
          changeType: "modify",
        },
      ],
    })

    // If publishing, make it the active version
    if (newStatus === "published") {
      this.activeVersions.set(contentId, versionId)
    }

    return true
  }

  // Create a branch from an existing version
  createBranch(
    contentId: string,
    sourceVersionId: string,
    branchData: Partial<ContentVersion>,
    author: string,
  ): string | null {
    const sourceVersion = this.getVersion(contentId, sourceVersionId)
    if (!sourceVersion) return null

    const branchId = this.createVersion(
      contentId,
      {
        ...sourceVersion,
        ...branchData,
        author,
        status: "draft",
        version: `${sourceVersion.version}_branch_${Date.now()}`,
      },
      sourceVersionId,
    )

    // Add branch action to change log
    const branchVersion = this.getVersion(contentId, branchId)
    if (branchVersion) {
      branchVersion.changeLog.push({
        timestamp: new Date(),
        author,
        action: "branch",
        description: `Branched from version ${sourceVersion.version}`,
        changes: [],
      })
    }

    return branchId
  }

  // Merge a branch back to main line
  mergeBranch(
    contentId: string,
    branchVersionId: string,
    targetVersionId: string,
    author: string,
    mergeStrategy: "overwrite" | "selective" = "overwrite",
  ): string | null {
    const branchVersion = this.getVersion(contentId, branchVersionId)
    const targetVersion = this.getVersion(contentId, targetVersionId)

    if (!branchVersion || !targetVersion) return null

    let mergedContent: any
    let changes: FieldChange[] = []

    if (mergeStrategy === "overwrite") {
      mergedContent = branchVersion.content
      changes = this.calculateChanges(targetVersion, branchVersion)
    } else {
      // Selective merge would require UI interaction
      mergedContent = this.selectiveMerge(targetVersion.content, branchVersion.content)
      changes = this.calculateChanges(targetVersion, { content: mergedContent })
    }

    const mergedVersionId = this.createVersion(
      contentId,
      {
        ...targetVersion,
        content: mergedContent,
        author,
        version: this.incrementVersion(targetVersion.version),
        status: "draft",
      },
      targetVersionId,
    )

    // Add merge action to change log
    const mergedVersion = this.getVersion(contentId, mergedVersionId)
    if (mergedVersion) {
      mergedVersion.changeLog.push({
        timestamp: new Date(),
        author,
        action: "merge",
        description: `Merged branch ${branchVersion.version} into ${targetVersion.version}`,
        changes,
      })
    }

    return mergedVersionId
  }

  // Compare two versions
  compareVersions(
    contentId: string,
    version1Id: string,
    version2Id: string,
  ): {
    changes: FieldChange[]
    metadataChanges: FieldChange[]
    summary: string
  } | null {
    const v1 = this.getVersion(contentId, version1Id)
    const v2 = this.getVersion(contentId, version2Id)

    if (!v1 || !v2) return null

    const changes = this.calculateChanges(v1, v2)
    const metadataChanges = this.calculateMetadataChanges(v1.metadata, v2.metadata)

    const summary = this.generateComparisonSummary(changes, metadataChanges)

    return { changes, metadataChanges, summary }
  }

  // Rollback to a previous version
  rollbackToVersion(contentId: string, targetVersionId: string, author: string): string | null {
    const targetVersion = this.getVersion(contentId, targetVersionId)
    if (!targetVersion) return null

    const rollbackVersionId = this.createVersion(contentId, {
      ...targetVersion,
      author,
      version: this.incrementVersion(this.getLatestVersion(contentId)?.version || "1.0"),
      status: "draft",
    })

    // Add rollback action to change log
    const rollbackVersion = this.getVersion(contentId, rollbackVersionId)
    if (rollbackVersion) {
      rollbackVersion.changeLog.push({
        timestamp: new Date(),
        author,
        action: "update",
        description: `Rolled back to version ${targetVersion.version}`,
        changes: [],
      })
    }

    return rollbackVersionId
  }

  private calculateChanges(oldVersion: ContentVersion, newVersion: Partial<ContentVersion>): FieldChange[] {
    const changes: FieldChange[] = []

    // Compare content (simplified)
    if (oldVersion.content !== newVersion.content) {
      changes.push({
        field: "content",
        oldValue: oldVersion.content,
        newValue: newVersion.content,
        changeType: "modify",
      })
    }

    // Compare title
    if (oldVersion.title !== newVersion.title) {
      changes.push({
        field: "title",
        oldValue: oldVersion.title,
        newValue: newVersion.title,
        changeType: "modify",
      })
    }

    // Compare metadata if provided
    if (newVersion.metadata) {
      const metadataChanges = this.calculateMetadataChanges(oldVersion.metadata, newVersion.metadata)
      changes.push(...metadataChanges.map((change) => ({ ...change, field: `metadata.${change.field}` })))
    }

    return changes
  }

  private calculateMetadataChanges(oldMeta: ContentMetadata, newMeta: ContentMetadata): FieldChange[] {
    const changes: FieldChange[] = []

    // Check each metadata field
    const fields: (keyof ContentMetadata)[] = [
      "difficulty",
      "estimatedTime",
      "skills",
      "prerequisites",
      "learningObjectives",
      "tags",
      "language",
      "format",
    ]

    for (const field of fields) {
      const oldValue = oldMeta[field]
      const newValue = newMeta[field]

      if (JSON.stringify(oldValue) !== JSON.stringify(newValue)) {
        changes.push({
          field,
          oldValue,
          newValue,
          changeType: "modify",
        })
      }
    }

    return changes
  }

  private generateComparisonSummary(changes: FieldChange[], metadataChanges: FieldChange[]): string {
    const totalChanges = changes.length + metadataChanges.length
    if (totalChanges === 0) return "No changes detected"

    const changeTypes = changes.map((c) => c.field).concat(metadataChanges.map((c) => `metadata.${c.field}`))
    return `${totalChanges} changes: ${changeTypes.join(", ")}`
  }

  private selectiveMerge(targetContent: any, branchContent: any): any {
    // Simplified selective merge - in reality, this would require more sophisticated logic
    return { ...targetContent, ...branchContent }
  }

  private incrementVersion(version: string): string {
    const parts = version.split(".")
    const minor = Number.parseInt(parts[1] || "0") + 1
    return `${parts[0]}.${minor}`
  }

  private getLatestVersion(contentId: string): ContentVersion | null {
    const versions = this.versions.get(contentId) || []
    return versions.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0] || null
  }

  // Get version analytics
  getVersionAnalytics(contentId: string): {
    totalVersions: number
    publishedVersions: number
    activeBranches: number
    averageTimeToPublish: number
    mostActiveAuthor: string
    changeFrequency: Record<string, number>
  } {
    const versions = this.versions.get(contentId) || []

    const publishedVersions = versions.filter((v) => v.status === "published").length
    const activeBranches = versions.filter((v) => v.branches.length > 0).length

    // Calculate average time to publish
    const publishTimes = versions
      .filter((v) => v.status === "published")
      .map((v) => {
        const createTime = v.changeLog.find((c) => c.action === "create")?.timestamp
        const publishTime = v.changeLog.find((c) => c.action === "publish")?.timestamp
        if (createTime && publishTime) {
          return publishTime.getTime() - createTime.getTime()
        }
        return 0
      })
      .filter((time) => time > 0)

    const averageTimeToPublish =
      publishTimes.length > 0
        ? publishTimes.reduce((a, b) => a + b, 0) / publishTimes.length / (1000 * 60 * 60 * 24) // days
        : 0

    // Find most active author
    const authorCounts = versions.reduce(
      (acc, v) => {
        acc[v.author] = (acc[v.author] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const mostActiveAuthor = Object.entries(authorCounts).sort(([, a], [, b]) => b - a)[0]?.[0] || "Unknown"

    // Calculate change frequency by field
    const changeFrequency = versions.reduce(
      (acc, version) => {
        version.changeLog.forEach((log) => {
          log.changes.forEach((change) => {
            acc[change.field] = (acc[change.field] || 0) + 1
          })
        })
        return acc
      },
      {} as Record<string, number>,
    )

    return {
      totalVersions: versions.length,
      publishedVersions,
      activeBranches,
      averageTimeToPublish,
      mostActiveAuthor,
      changeFrequency,
    }
  }
}

export const contentVersioningSystem = new ContentVersioningSystem()
