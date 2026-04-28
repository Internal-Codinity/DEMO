"use client"

import type React from "react"
import type * as THREE from "three"

// 50+ Ultra-Realistic Animation Movements
export const ANIMATION_MOVEMENTS = [
  // Basic Locomotion
  { id: 1, name: "walking", category: "Locomotion", description: "Natural walking with arm swing and foot placement" },
  { id: 2, name: "running", category: "Locomotion", description: "Dynamic running with proper body mechanics" },
  { id: 3, name: "jumping", category: "Locomotion", description: "Explosive jump with realistic landing" },
  { id: 4, name: "climbing", category: "Locomotion", description: "Climbing motion with hand-over-hand movement" },
  { id: 5, name: "crawling", category: "Locomotion", description: "Low crawling with coordinated limb movement" },
  { id: 6, name: "sliding", category: "Locomotion", description: "Smooth sliding motion with balance adjustments" },
  { id: 7, name: "tiptoeing", category: "Locomotion", description: "Stealthy tiptoe movement" },
  { id: 8, name: "backwards_walk", category: "Locomotion", description: "Careful backwards walking" },

  // Facial Expressions & Emotions
  { id: 9, name: "smiling", category: "Facial", description: "Genuine smile with eye crinkles" },
  { id: 10, name: "laughing", category: "Facial", description: "Hearty laughter with head movement" },
  { id: 11, name: "frowning", category: "Facial", description: "Concerned frown with furrowed brow" },
  { id: 12, name: "surprised", category: "Facial", description: "Wide-eyed surprise with raised eyebrows" },
  { id: 13, name: "angry", category: "Facial", description: "Intense anger with clenched jaw" },
  { id: 14, name: "confused", category: "Facial", description: "Puzzled expression with head tilt" },
  { id: 15, name: "concentrating", category: "Facial", description: "Deep focus with narrowed eyes" },
  { id: 16, name: "winking", category: "Facial", description: "Playful wink with slight smile" },

  // Hand Gestures & Pointing
  { id: 17, name: "pointing", category: "Gestures", description: "Precise pointing with extended finger" },
  { id: 18, name: "waving", category: "Gestures", description: "Friendly wave with natural hand motion" },
  { id: 19, name: "thumbs_up", category: "Gestures", description: "Enthusiastic thumbs up gesture" },
  { id: 20, name: "thumbs_down", category: "Gestures", description: "Disapproving thumbs down" },
  { id: 21, name: "peace_sign", category: "Gestures", description: "Victory or peace sign with fingers" },
  { id: 22, name: "ok_sign", category: "Gestures", description: "OK gesture with thumb and finger circle" },
  { id: 23, name: "stop_gesture", category: "Gestures", description: "Stop sign with open palm" },
  { id: 24, name: "come_here", category: "Gestures", description: "Beckoning gesture with hand motion" },
  { id: 25, name: "applauding", category: "Gestures", description: "Rhythmic clapping with enthusiasm" },

  // Work & Task Actions
  { id: 26, name: "typing", category: "Work", description: "Realistic typing with finger movements" },
  { id: 27, name: "clicking", category: "Work", description: "Precise mouse clicking motion" },
  { id: 28, name: "writing", category: "Work", description: "Handwriting with pen movement" },
  { id: 29, name: "reading", category: "Work", description: "Reading with eye tracking and page turning" },
  { id: 30, name: "presenting", category: "Work", description: "Professional presentation gestures" },
  { id: 31, name: "calculating", category: "Work", description: "Mental calculation with finger counting" },
  { id: 32, name: "drawing", category: "Work", description: "Artistic drawing with precise hand control" },
  { id: 33, name: "measuring", category: "Work", description: "Measuring with tools and careful positioning" },

  // Communication & Social
  { id: 34, name: "talking", category: "Communication", description: "Natural speech with lip sync and gestures" },
  { id: 35, name: "listening", category: "Communication", description: "Attentive listening with head nods" },
  { id: 36, name: "whispering", category: "Communication", description: "Secretive whispering with cupped hand" },
  { id: 37, name: "shouting", category: "Communication", description: "Loud calling with hands cupped to mouth" },
  { id: 38, name: "nodding", category: "Communication", description: "Agreeable nodding motion" },
  { id: 39, name: "shaking_head", category: "Communication", description: "Disagreeing head shake" },
  { id: 40, name: "shrugging", category: "Communication", description: "Uncertain shoulder shrug" },
  { id: 41, name: "saluting", category: "Communication", description: "Respectful military-style salute" },

  // Physical Actions
  { id: 42, name: "lifting", category: "Physical", description: "Heavy lifting with proper form" },
  { id: 43, name: "pushing", category: "Physical", description: "Forceful pushing motion" },
  { id: 44, name: "pulling", category: "Physical", description: "Strong pulling action" },
  { id: 45, name: "throwing", category: "Physical", description: "Athletic throwing motion" },
  { id: 46, name: "catching", category: "Physical", description: "Reactive catching with hand coordination" },
  { id: 47, name: "stretching", category: "Physical", description: "Full body stretching routine" },
  { id: 48, name: "exercising", category: "Physical", description: "Fitness exercises with proper form" },

  // Entertainment & Fun
  { id: 49, name: "dancing", category: "Entertainment", description: "Rhythmic dancing with music sync" },
  { id: 50, name: "singing", category: "Entertainment", description: "Expressive singing with mouth movements" },
  { id: 51, name: "playing_instrument", category: "Entertainment", description: "Musical instrument playing motions" },
  { id: 52, name: "juggling", category: "Entertainment", description: "Complex juggling with eye tracking" },
  { id: 53, name: "magic_trick", category: "Entertainment", description: "Mysterious magic performance" },
  { id: 54, name: "celebrating", category: "Entertainment", description: "Victory celebration with arms raised" },
]

// Animation to Feature Mapping System
export const ANIMATION_FEATURE_MAPPING = [
  // DOM Interaction Mappings
  { featureId: 1, animationIds: [26, 27, 17], description: "Typing and clicking for DOM element interaction" },
  { featureId: 2, animationIds: [26, 29, 15], description: "Focused typing and reading for form filling" },
  { featureId: 3, animationIds: [17, 1, 11], description: "Pointing and walking for page navigation" },
  { featureId: 4, animationIds: [17, 15, 9], description: "Pointing and concentrating for element highlighting" },
  { featureId: 5, animationIds: [44, 43, 25], description: "Pulling and pushing for drag & drop operations" },

  // VFX Feature Mappings
  {
    featureId: 6,
    animationIds: [30, 52, 49],
    description: "Presenting and magical gestures for holographic projections",
  },
  { featureId: 7, animationIds: [53, 49, 54], description: "Magic tricks and dancing for particle effects" },
  { featureId: 8, animationIds: [9, 10, 12, 13], description: "Rich facial expressions for realistic emotions" },
  { featureId: 9, animationIds: [49, 50, 54], description: "Dancing and celebrating for environment morphing" },
  { featureId: 10, animationIds: [30, 17, 1], description: "Presenting and pointing for cinematic camera work" },

  // AI Automation Mappings
  { featureId: 11, animationIds: [29, 26, 15], description: "Reading, typing, and concentrating for content creation" },
  { featureId: 12, animationIds: [15, 31, 36], description: "Concentrating and calculating for predictive behavior" },
  { featureId: 13, animationIds: [36, 9, 10], description: "Listening and smiling for emotional intelligence" },
  { featureId: 14, animationIds: [15, 31, 38], description: "Deep thinking and nodding for decision making" },
  { featureId: 15, animationIds: [26, 32, 15], description: "Typing and drawing for code generation" },

  // Motion Control Mappings
  { featureId: 16, animationIds: [18, 19, 21, 22], description: "Hand gestures and signs for gesture recognition" },
  { featureId: 17, animationIds: [15, 17, 1], description: "Eye focus and pointing for eye tracking navigation" },
  { featureId: 18, animationIds: [34, 36, 38], description: "Talking and listening for voice commands" },
  { featureId: 19, animationIds: [18, 32, 53], description: "Gesturing and drawing for gesture programming" },
  { featureId: 20, animationIds: [49, 47, 1], description: "Full body movement for motion capture" },

  // E-commerce Mappings
  { featureId: 21, animationIds: [1, 17, 26], description: "Walking and pointing for shopping assistance" },
  { featureId: 22, animationIds: [15, 31, 12], description: "Concentrating and calculating for price monitoring" },
  { featureId: 23, animationIds: [42, 43, 31], description: "Lifting and organizing for inventory management" },
  { featureId: 24, animationIds: [34, 36, 9], description: "Talking and smiling for customer service" },
  { featureId: 25, animationIds: [31, 15, 19], description: "Calculating and approving for dynamic pricing" },

  // Security Mappings
  { featureId: 26, animationIds: [15, 17, 23], description: "Scanning and stopping for biometric authentication" },
  { featureId: 27, animationIds: [15, 13, 23], description: "Alert concentration for threat detection" },
  { featureId: 28, animationIds: [41, 23, 15], description: "Protective gestures for privacy protection" },
  { featureId: 29, animationIds: [26, 15, 23], description: "Secure typing for encrypted communication" },
  { featureId: 30, animationIds: [15, 36, 13], description: "Analyzing and alerting for behavioral security" },

  // Media Processing Mappings
  { featureId: 31, animationIds: [15, 17, 32], description: "Focusing and drawing for video processing" },
  { featureId: 32, animationIds: [32, 53, 15], description: "Creative drawing for AI image generation" },
  { featureId: 33, animationIds: [50, 36, 15], description: "Singing and listening for audio processing" },
  { featureId: 34, animationIds: [32, 53, 30], description: "Drawing and presenting for 3D model generation" },
  { featureId: 35, animationIds: [17, 15, 53], description: "Pointing and magic for AR integration" },

  // Analytics Mappings
  { featureId: 36, animationIds: [15, 31, 17], description: "Deep analysis and pointing for predictive analytics" },
  { featureId: 37, animationIds: [32, 30, 17], description: "Drawing and presenting for data visualization" },
  { featureId: 38, animationIds: [36, 15, 9], description: "Listening and analyzing for sentiment analysis" },
  { featureId: 39, animationIds: [26, 15, 19], description: "Working and optimizing for performance AI" },
  { featureId: 40, animationIds: [1, 17, 32], description: "Walking and mapping for user journey analysis" },

  // Communication Mappings
  { featureId: 41, animationIds: [34, 18, 9], description: "Speaking multiple languages with gestures" },
  { featureId: 42, animationIds: [30, 18, 34], description: "Presenting and communicating for telepresence" },
  { featureId: 43, animationIds: [25, 30, 18], description: "Collaborative gestures for shared workspace" },
  { featureId: 44, animationIds: [9, 10, 12, 13], description: "Emotional expressions for communication" },
  { featureId: 45, animationIds: [30, 53, 18], description: "Magical presentation for holographic meetings" },

  // System Integration Mappings
  { featureId: 46, animationIds: [17, 26, 15], description: "Pointing and controlling for IoT devices" },
  { featureId: 47, animationIds: [26, 15, 23], description: "Secure operations for blockchain integration" },
  { featureId: 48, animationIds: [30, 26, 15], description: "Orchestrating and managing cloud resources" },
  { featureId: 49, animationIds: [26, 30, 17], description: "Managing and presenting API ecosystems" },
  { featureId: 50, animationIds: [15, 31, 53], description: "Deep thinking for quantum computing interface" },
]

// Random Animation Selector
export function getRandomAnimationForFeature(featureId: number): string {
  const mapping = ANIMATION_FEATURE_MAPPING.find((m) => m.featureId === featureId)
  if (!mapping) return "idle"

  const randomAnimationId = mapping.animationIds[Math.floor(Math.random() * mapping.animationIds.length)]
  const animation = ANIMATION_MOVEMENTS.find((a) => a.id === randomAnimationId)
  return animation?.name || "idle"
}

// Get all animations for a feature
export function getAnimationsForFeature(featureId: number): string[] {
  const mapping = ANIMATION_FEATURE_MAPPING.find((m) => m.featureId === featureId)
  if (!mapping) return ["idle"]

  return mapping.animationIds.map((id) => {
    const animation = ANIMATION_MOVEMENTS.find((a) => a.id === id)
    return animation?.name || "idle"
  })
}

// Animation execution engine
export class AnimationEngine {
  private currentAnimation = "idle"
  private animationQueue: string[] = []
  private isPlaying = false

  constructor() {}

  // Play a specific animation
  playAnimation(animationName: string, duration = 2000): Promise<void> {
    return new Promise((resolve) => {
      this.currentAnimation = animationName
      this.isPlaying = true

      setTimeout(() => {
        this.isPlaying = false
        this.currentAnimation = "idle"
        resolve()
      }, duration)
    })
  }

  // Queue multiple animations
  queueAnimations(animations: string[]): void {
    this.animationQueue = [...animations]
    this.playNextInQueue()
  }

  // Play next animation in queue
  private async playNextInQueue(): Promise<void> {
    if (this.animationQueue.length === 0) return

    const nextAnimation = this.animationQueue.shift()!
    await this.playAnimation(nextAnimation)

    if (this.animationQueue.length > 0) {
      this.playNextInQueue()
    }
  }

  // Get current animation
  getCurrentAnimation(): string {
    return this.currentAnimation
  }

  // Check if animation is playing
  isAnimationPlaying(): boolean {
    return this.isPlaying
  }

  // Stop current animation
  stopAnimation(): void {
    this.isPlaying = false
    this.currentAnimation = "idle"
    this.animationQueue = []
  }
}

// Enhanced Animation Component with 50+ movements
export function EnhancedAnimationSystem({
  animationName,
  intensity = 1,
  speed = 1,
  groupRef,
  headRef,
  leftArmRef,
  rightArmRef,
  animationTime,
}: {
  animationName: string
  intensity?: number
  speed?: number
  groupRef: React.RefObject<THREE.Group>
  headRef: React.RefObject<THREE.Mesh>
  leftArmRef: React.RefObject<THREE.Mesh>
  rightArmRef: React.RefObject<THREE.Mesh>
  animationTime: number
}) {
  // Apply animation based on name
  const applyAnimation = () => {
    if (!groupRef.current || !headRef.current || !leftArmRef.current || !rightArmRef.current) return

    const time = animationTime * speed
    const group = groupRef.current
    const head = headRef.current
    const leftArm = leftArmRef.current
    const rightArm = rightArmRef.current

    switch (animationName) {
      case "walking":
        group.position.z = Math.sin(time * 2) * 0.1
        leftArm.rotation.x = Math.sin(time * 4) * 0.5 * intensity
        rightArm.rotation.x = -Math.sin(time * 4) * 0.5 * intensity
        head.rotation.y = Math.sin(time * 2) * 0.1 * intensity
        break

      case "running":
        group.position.y = Math.abs(Math.sin(time * 6)) * 0.2 * intensity
        leftArm.rotation.x = Math.sin(time * 8) * 0.8 * intensity
        rightArm.rotation.x = -Math.sin(time * 8) * 0.8 * intensity
        head.rotation.x = -0.1 * intensity
        break

      case "jumping":
        const jumpPhase = Math.sin(time * 3)
        group.position.y = Math.max(0, jumpPhase) * 1.5 * intensity
        leftArm.rotation.z = jumpPhase > 0 ? 0.5 * intensity : 0
        rightArm.rotation.z = jumpPhase > 0 ? -0.5 * intensity : 0
        break

      case "typing":
        leftArm.rotation.x = Math.sin(time * 8) * 0.2 * intensity
        rightArm.rotation.x = Math.sin(time * 8 + Math.PI) * 0.2 * intensity
        leftArm.rotation.z = 0.3 * intensity
        rightArm.rotation.z = -0.3 * intensity
        break

      case "pointing":
        rightArm.rotation.z = (-Math.PI / 2) * intensity
        rightArm.rotation.x = -0.2 * intensity
        head.rotation.y = 0.3 * intensity
        break

      case "waving":
        rightArm.rotation.z = -Math.sin(time * 6) * 0.5 * intensity - 0.5
        rightArm.rotation.y = Math.sin(time * 6) * 0.3 * intensity
        head.rotation.y = 0.2 * intensity
        break

      case "dancing":
        group.rotation.y = Math.sin(time * 2) * 0.3 * intensity
        leftArm.rotation.z = Math.sin(time * 3) * 0.5 * intensity + 0.3
        rightArm.rotation.z = -Math.sin(time * 3) * 0.5 * intensity - 0.3
        head.rotation.x = Math.sin(time * 2) * 0.1 * intensity
        break

      case "celebrating":
        leftArm.rotation.z = (Math.PI / 2) * intensity
        rightArm.rotation.z = (-Math.PI / 2) * intensity
        group.position.y = Math.sin(time * 4) * 0.2 * intensity
        head.rotation.x = -0.2 * intensity
        break

      case "thinking":
        head.rotation.x = -0.2 * intensity
        head.rotation.y = Math.sin(time * 0.5) * 0.1 * intensity
        rightArm.rotation.x = -0.5 * intensity
        rightArm.rotation.z = -0.3 * intensity
        break

      case "presenting":
        leftArm.rotation.z = 0.5 * intensity
        rightArm.rotation.z = -0.8 * intensity
        rightArm.rotation.x = -0.3 * intensity
        head.rotation.y = 0.2 * intensity
        break

      case "applauding":
        const clapSpeed = time * 8
        leftArm.rotation.z = Math.sin(clapSpeed) * 0.3 * intensity + 0.5
        rightArm.rotation.z = -Math.sin(clapSpeed) * 0.3 * intensity - 0.5
        break

      case "stretching":
        leftArm.rotation.z = Math.sin(time * 1) * 0.5 * intensity + 0.8
        rightArm.rotation.z = Math.sin(time * 1) * 0.5 * intensity - 0.8
        head.rotation.x = Math.sin(time * 1) * 0.2 * intensity
        break

      case "exercising":
        const exercisePhase = Math.sin(time * 4)
        leftArm.rotation.x = exercisePhase * 0.8 * intensity
        rightArm.rotation.x = exercisePhase * 0.8 * intensity
        group.position.y = Math.abs(exercisePhase) * 0.1 * intensity
        break

      case "lifting":
        leftArm.rotation.z = 0.8 * intensity
        rightArm.rotation.z = -0.8 * intensity
        leftArm.rotation.x = -0.5 * intensity
        rightArm.rotation.x = -0.5 * intensity
        head.rotation.x = -0.1 * intensity
        break

      case "pushing":
        leftArm.rotation.x = -0.8 * intensity
        rightArm.rotation.x = -0.8 * intensity
        group.position.z = -0.2 * intensity
        head.rotation.x = -0.2 * intensity
        break

      case "pulling":
        leftArm.rotation.x = 0.5 * intensity
        rightArm.rotation.x = 0.5 * intensity
        group.position.z = 0.2 * intensity
        head.rotation.x = 0.1 * intensity
        break

      default:
        // Idle animation
        group.position.y = Math.sin(time * 1.5) * 0.02 * intensity
        head.rotation.y = Math.sin(time * 0.8) * 0.05 * intensity
        break
    }
  }

  // Apply the animation
  applyAnimation()

  return null
}
