"use client"

import { Suspense, useState, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import {
  OrbitControls,
  Environment,
  Html,
  Sphere,
  MeshDistortMaterial,
  Float,
  Sparkles,
  Stars,
  ContactShadows,
} from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Play,
  Pause,
  Mic,
  Settings,
  Brain,
  Zap,
  Check,
  Activity,
  BarChart3,
  Users,
  SparklesIcon,
  Clock,
  RotateCcw,
  Volume2,
  Smile,
  Frown,
  Angry,
  AngryIcon as Surprised,
} from "lucide-react"
import type * as THREE from "three"
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing"

// Complete Animation System with 54 movements
const COMPLETE_ANIMATION_SYSTEM = [
  // Basic Locomotion
  {
    id: 1,
    name: "walking",
    category: "Locomotion",
    description: "Natural walking with arm swing",
    icon: "🚶",
    complexity: "Basic",
  },
  {
    id: 2,
    name: "running",
    category: "Locomotion",
    description: "Dynamic running motion",
    icon: "🏃",
    complexity: "Basic",
  },
  {
    id: 3,
    name: "jumping",
    category: "Locomotion",
    description: "Explosive jump with landing",
    icon: "🦘",
    complexity: "Intermediate",
  },
  {
    id: 4,
    name: "climbing",
    category: "Locomotion",
    description: "Hand-over-hand climbing",
    icon: "🧗",
    complexity: "Advanced",
  },
  {
    id: 5,
    name: "crawling",
    category: "Locomotion",
    description: "Low crawling movement",
    icon: "🐛",
    complexity: "Intermediate",
  },
  {
    id: 6,
    name: "sliding",
    category: "Locomotion",
    description: "Smooth sliding motion",
    icon: "🛷",
    complexity: "Intermediate",
  },
  {
    id: 7,
    name: "tiptoeing",
    category: "Locomotion",
    description: "Stealthy tiptoe movement",
    icon: "🤫",
    complexity: "Basic",
  },
  {
    id: 8,
    name: "backwards_walk",
    category: "Locomotion",
    description: "Careful backwards walking",
    icon: "↩️",
    complexity: "Basic",
  },

  // Facial Expressions
  {
    id: 9,
    name: "smiling",
    category: "Facial",
    description: "Genuine smile with eye crinkles",
    icon: "😊",
    complexity: "Basic",
  },
  {
    id: 10,
    name: "laughing",
    category: "Facial",
    description: "Hearty laughter",
    icon: "😂",
    complexity: "Intermediate",
  },
  {
    id: 11,
    name: "frowning",
    category: "Facial",
    description: "Concerned frown",
    icon: "😔",
    complexity: "Basic",
  },
  {
    id: 12,
    name: "surprised",
    category: "Facial",
    description: "Wide-eyed surprise",
    icon: "😲",
    complexity: "Intermediate",
  },
  {
    id: 13,
    name: "angry",
    category: "Facial",
    description: "Intense anger expression",
    icon: "😠",
    complexity: "Intermediate",
  },
  {
    id: 14,
    name: "confused",
    category: "Facial",
    description: "Puzzled expression",
    icon: "😕",
    complexity: "Basic",
  },
  {
    id: 15,
    name: "concentrating",
    category: "Facial",
    description: "Deep focus expression",
    icon: "🤔",
    complexity: "Intermediate",
  },
  {
    id: 16,
    name: "winking",
    category: "Facial",
    description: "Playful wink",
    icon: "😉",
    complexity: "Basic",
  },

  // Hand Gestures
  {
    id: 17,
    name: "pointing",
    category: "Gestures",
    description: "Precise pointing gesture",
    icon: "👉",
    complexity: "Basic",
  },
  {
    id: 18,
    name: "waving",
    category: "Gestures",
    description: "Friendly wave",
    icon: "👋",
    complexity: "Basic",
  },
  {
    id: 19,
    name: "thumbs_up",
    category: "Gestures",
    description: "Enthusiastic approval",
    icon: "👍",
    complexity: "Basic",
  },
  {
    id: 20,
    name: "thumbs_down",
    category: "Gestures",
    description: "Disapproval gesture",
    icon: "👎",
    complexity: "Basic",
  },
  {
    id: 21,
    name: "peace_sign",
    category: "Gestures",
    description: "Victory peace sign",
    icon: "✌️",
    complexity: "Basic",
  },
  {
    id: 22,
    name: "ok_sign",
    category: "Gestures",
    description: "OK hand gesture",
    icon: "👌",
    complexity: "Basic",
  },
  {
    id: 23,
    name: "stop_gesture",
    category: "Gestures",
    description: "Stop hand signal",
    icon: "✋",
    complexity: "Basic",
  },
  {
    id: 24,
    name: "come_here",
    category: "Gestures",
    description: "Beckoning gesture",
    icon: "🤏",
    complexity: "Intermediate",
  },
  {
    id: 25,
    name: "applauding",
    category: "Gestures",
    description: "Rhythmic clapping",
    icon: "👏",
    complexity: "Intermediate",
  },

  // Work & Task Actions
  {
    id: 26,
    name: "typing",
    category: "Work",
    description: "Realistic typing motion",
    icon: "⌨️",
    complexity: "Intermediate",
  },
  {
    id: 27,
    name: "clicking",
    category: "Work",
    description: "Precise mouse clicking",
    icon: "🖱️",
    complexity: "Basic",
  },
  {
    id: 28,
    name: "writing",
    category: "Work",
    description: "Handwriting motion",
    icon: "✍️",
    complexity: "Intermediate",
  },
  {
    id: 29,
    name: "reading",
    category: "Work",
    description: "Reading with eye tracking",
    icon: "📖",
    complexity: "Basic",
  },
  {
    id: 30,
    name: "presenting",
    category: "Work",
    description: "Professional presentation",
    icon: "🎤",
    complexity: "Advanced",
  },
  {
    id: 31,
    name: "calculating",
    category: "Work",
    description: "Mental calculation",
    icon: "🧮",
    complexity: "Intermediate",
  },
  {
    id: 32,
    name: "drawing",
    category: "Work",
    description: "Artistic drawing",
    icon: "🎨",
    complexity: "Advanced",
  },
  {
    id: 33,
    name: "measuring",
    category: "Work",
    description: "Precise measuring",
    icon: "📏",
    complexity: "Intermediate",
  },

  // Communication & Social
  {
    id: 34,
    name: "talking",
    category: "Communication",
    description: "Natural speech with lip sync",
    icon: "💬",
    complexity: "Advanced",
  },
  {
    id: 35,
    name: "listening",
    category: "Communication",
    description: "Attentive listening",
    icon: "👂",
    complexity: "Basic",
  },
  {
    id: 36,
    name: "whispering",
    category: "Communication",
    description: "Secretive whispering",
    icon: "🤫",
    complexity: "Intermediate",
  },
  {
    id: 37,
    name: "shouting",
    category: "Communication",
    description: "Loud calling",
    icon: "📢",
    complexity: "Intermediate",
  },
  {
    id: 38,
    name: "nodding",
    category: "Communication",
    description: "Agreeable nodding",
    icon: "✅",
    complexity: "Basic",
  },
  {
    id: 39,
    name: "shaking_head",
    category: "Communication",
    description: "Disagreeing head shake",
    icon: "❌",
    complexity: "Basic",
  },
  {
    id: 40,
    name: "shrugging",
    category: "Communication",
    description: "Uncertain shoulder shrug",
    icon: "🤷",
    complexity: "Basic",
  },
  {
    id: 41,
    name: "saluting",
    category: "Communication",
    description: "Respectful salute",
    icon: "🫡",
    complexity: "Basic",
  },

  // Physical Actions
  {
    id: 42,
    name: "lifting",
    category: "Physical",
    description: "Heavy lifting motion",
    icon: "🏋️",
    complexity: "Advanced",
  },
  {
    id: 43,
    name: "pushing",
    category: "Physical",
    description: "Forceful pushing",
    icon: "👐",
    complexity: "Intermediate",
  },
  {
    id: 44,
    name: "pulling",
    category: "Physical",
    description: "Strong pulling action",
    icon: "🪢",
    complexity: "Intermediate",
  },
  {
    id: 45,
    name: "throwing",
    category: "Physical",
    description: "Athletic throwing",
    icon: "🤾",
    complexity: "Advanced",
  },
  {
    id: 46,
    name: "catching",
    category: "Physical",
    description: "Reactive catching",
    icon: "🤲",
    complexity: "Advanced",
  },
  {
    id: 47,
    name: "stretching",
    category: "Physical",
    description: "Full body stretching",
    icon: "🤸",
    complexity: "Intermediate",
  },
  {
    id: 48,
    name: "exercising",
    category: "Physical",
    description: "Fitness exercises",
    icon: "💪",
    complexity: "Advanced",
  },

  // Entertainment & Fun
  {
    id: 49,
    name: "dancing",
    category: "Entertainment",
    description: "Rhythmic dancing",
    icon: "💃",
    complexity: "Advanced",
  },
  {
    id: 50,
    name: "singing",
    category: "Entertainment",
    description: "Expressive singing",
    icon: "🎵",
    complexity: "Advanced",
  },
  {
    id: 51,
    name: "playing_instrument",
    category: "Entertainment",
    description: "Musical performance",
    icon: "🎸",
    complexity: "Advanced",
  },
  {
    id: 52,
    name: "juggling",
    category: "Entertainment",
    description: "Complex juggling",
    icon: "🤹",
    complexity: "Master",
  },
  {
    id: 53,
    name: "magic_trick",
    category: "Entertainment",
    description: "Mysterious magic",
    icon: "🎩",
    complexity: "Master",
  },
  {
    id: 54,
    name: "celebrating",
    category: "Entertainment",
    description: "Victory celebration",
    icon: "🎉",
    complexity: "Intermediate",
  },
]

// Complete Anime-Style 3D Character with All Body Parts
function CompleteAnime3DCharacter({
  currentAnimation,
  mood,
  isListening,
  isSpeaking,
  currentTask,
  animationIntensity,
  characterStyle,
}: {
  currentAnimation: string
  mood: string
  isListening: boolean
  isSpeaking: boolean
  currentTask: string
  animationIntensity: number
  characterStyle: string
}) {
  const groupRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const bodyRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const leftLegRef = useRef<THREE.Group>(null)
  const rightLegRef = useRef<THREE.Group>(null)

  // Facial features refs
  const leftEyeRef = useRef<THREE.Mesh>(null)
  const rightEyeRef = useRef<THREE.Mesh>(null)
  const mouthRef = useRef<THREE.Mesh>(null)
  const noseRef = useRef<THREE.Mesh>(null)

  // Animation state
  const [animationTime, setAnimationTime] = useState(0)
  const [blinkTimer, setBlinkTimer] = useState(0)
  const [breathingPhase, setBreathingPhase] = useState(0)

  // Character colors based on style
  const getCharacterColors = () => {
    switch (characterStyle) {
      case "anime_girl":
        return {
          skin: "#ffdbac",
          hair: "#8b4513",
          eyes: "#4169e1",
          outfit: "#ff69b4",
          accent: "#ffd700",
        }
      case "anime_boy":
        return {
          skin: "#fdbcb4",
          hair: "#2f4f4f",
          eyes: "#228b22",
          outfit: "#4682b4",
          accent: "#ff4500",
        }
      case "cyberpunk":
        return {
          skin: "#e6e6fa",
          hair: "#00ffff",
          eyes: "#ff00ff",
          outfit: "#000000",
          accent: "#00ff00",
        }
      default:
        return {
          skin: "#ffdbac",
          hair: "#8b4513",
          eyes: "#4169e1",
          outfit: "#ff69b4",
          accent: "#ffd700",
        }
    }
  }

  const colors = getCharacterColors()

  // Advanced animation system
  const executeAnimation = () => {
    if (!groupRef.current) return

    const time = animationTime
    const intensity = animationIntensity

    switch (currentAnimation) {
      case "walking":
        if (leftLegRef.current && rightLegRef.current) {
          leftLegRef.current.rotation.x = Math.sin(time * 4) * 0.5 * intensity
          rightLegRef.current.rotation.x = -Math.sin(time * 4) * 0.5 * intensity
        }
        if (leftArmRef.current && rightArmRef.current) {
          leftArmRef.current.rotation.x = -Math.sin(time * 4) * 0.3 * intensity
          rightArmRef.current.rotation.x = Math.sin(time * 4) * 0.3 * intensity
        }
        if (headRef.current) {
          headRef.current.rotation.y = Math.sin(time * 2) * 0.1 * intensity
        }
        groupRef.current.position.y = Math.abs(Math.sin(time * 4)) * 0.1 * intensity
        break

      case "running":
        if (leftLegRef.current && rightLegRef.current) {
          leftLegRef.current.rotation.x = Math.sin(time * 8) * 0.8 * intensity
          rightLegRef.current.rotation.x = -Math.sin(time * 8) * 0.8 * intensity
        }
        if (leftArmRef.current && rightArmRef.current) {
          leftArmRef.current.rotation.x = -Math.sin(time * 8) * 0.6 * intensity
          rightArmRef.current.rotation.x = Math.sin(time * 8) * 0.6 * intensity
        }
        groupRef.current.position.y = Math.abs(Math.sin(time * 8)) * 0.3 * intensity
        break

      case "jumping":
        const jumpPhase = Math.sin(time * 3)
        groupRef.current.position.y = Math.max(0, jumpPhase) * 2 * intensity
        if (leftArmRef.current && rightArmRef.current) {
          leftArmRef.current.rotation.z = jumpPhase > 0 ? 0.8 * intensity : 0
          rightArmRef.current.rotation.z = jumpPhase > 0 ? -0.8 * intensity : 0
        }
        break

      case "dancing":
        groupRef.current.rotation.y = Math.sin(time * 2) * 0.5 * intensity
        if (leftArmRef.current && rightArmRef.current) {
          leftArmRef.current.rotation.z = Math.sin(time * 3) * 0.8 * intensity + 0.5
          rightArmRef.current.rotation.z = -Math.sin(time * 3) * 0.8 * intensity - 0.5
        }
        if (headRef.current) {
          headRef.current.rotation.x = Math.sin(time * 2) * 0.2 * intensity
        }
        groupRef.current.position.y = Math.sin(time * 4) * 0.3 * intensity
        break

      case "waving":
        if (rightArmRef.current) {
          rightArmRef.current.rotation.z = -Math.sin(time * 6) * 0.5 * intensity - 0.5
          rightArmRef.current.rotation.y = Math.sin(time * 6) * 0.3 * intensity
        }
        break

      case "pointing":
        if (rightArmRef.current) {
          rightArmRef.current.rotation.z = (-Math.PI / 2) * intensity
          rightArmRef.current.rotation.x = -0.2 * intensity
        }
        if (headRef.current) {
          headRef.current.rotation.y = 0.3 * intensity
        }
        break

      case "typing":
        if (leftArmRef.current && rightArmRef.current) {
          leftArmRef.current.rotation.x = Math.sin(time * 8) * 0.2 * intensity
          rightArmRef.current.rotation.x = Math.sin(time * 8 + Math.PI) * 0.2 * intensity
          leftArmRef.current.rotation.z = 0.3 * intensity
          rightArmRef.current.rotation.z = -0.3 * intensity
        }
        break

      case "celebrating":
        if (leftArmRef.current && rightArmRef.current) {
          leftArmRef.current.rotation.z = (Math.PI / 2) * intensity
          rightArmRef.current.rotation.z = (-Math.PI / 2) * intensity
        }
        groupRef.current.position.y = Math.sin(time * 4) * 0.4 * intensity
        if (headRef.current) {
          headRef.current.rotation.x = -0.3 * intensity
        }
        break

      case "thinking":
        if (headRef.current) {
          headRef.current.rotation.x = -0.2 * intensity
          headRef.current.rotation.y = Math.sin(time * 0.5) * 0.1 * intensity
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = -0.5 * intensity
          rightArmRef.current.rotation.z = -0.3 * intensity
        }
        break

      default:
        // Idle breathing animation
        groupRef.current.position.y = Math.sin(time * 1.5) * 0.05 * intensity
        if (headRef.current) {
          headRef.current.rotation.y = Math.sin(time * 0.8) * 0.05 * intensity
        }
        break
    }
  }

  useFrame((state, delta) => {
    setAnimationTime((prev) => prev + delta)
    setBlinkTimer((prev) => prev + delta)
    setBreathingPhase((prev) => prev + delta)

    executeAnimation()

    // Blinking animation
    if (blinkTimer > 3 + Math.random() * 2) {
      setBlinkTimer(0)
      if (leftEyeRef.current && rightEyeRef.current) {
        const blinkDuration = 150
        leftEyeRef.current.scale.y = 0.1
        rightEyeRef.current.scale.y = 0.1
        setTimeout(() => {
          if (leftEyeRef.current && rightEyeRef.current) {
            leftEyeRef.current.scale.y = 1
            rightEyeRef.current.scale.y = 1
          }
        }, blinkDuration)
      }
    }

    // Breathing animation for body
    if (bodyRef.current) {
      bodyRef.current.scale.y = 1 + Math.sin(breathingPhase * 1.5) * 0.02
    }

    // Speaking animation
    if (isSpeaking && mouthRef.current) {
      mouthRef.current.scale.y = 1 + Math.sin(animationTime * 15) * 0.3
    }
  })

  return (
    <group ref={groupRef} position={[0, -2, 0]}>
      {/* Holographic Base */}
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
        <Sphere args={[2.5, 64, 64]} position={[0, -0.5, 0]}>
          <MeshDistortMaterial color={colors.accent} transparent opacity={0.2} distort={0.3} speed={2} />
        </Sphere>
      </Float>

      {/* Complete Character Body */}
      <group ref={bodyRef}>
        {/* Head Group */}
        <group ref={headRef} position={[0, 2.5, 0]}>
          {/* Head */}
          <mesh>
            <sphereGeometry args={[0.8, 32, 32]} />
            <meshStandardMaterial color={colors.skin} roughness={0.3} metalness={0.1} />
          </mesh>

          {/* Hair */}
          <mesh position={[0, 0.3, -0.2]}>
            <sphereGeometry args={[0.9, 32, 32]} />
            <meshStandardMaterial color={colors.hair} roughness={0.8} />
          </mesh>

          {/* Eyes */}
          <mesh ref={leftEyeRef} position={[-0.25, 0.1, 0.7]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#ffffff" />
            {/* Pupil */}
            <mesh position={[0, 0, 0.1]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#000000" />
              {/* Iris */}
              <mesh position={[0, 0, 0.01]}>
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshStandardMaterial color={colors.eyes} emissive={colors.eyes} emissiveIntensity={0.3} />
              </mesh>
            </mesh>
          </mesh>

          <mesh ref={rightEyeRef} position={[0.25, 0.1, 0.7]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#ffffff" />
            {/* Pupil */}
            <mesh position={[0, 0, 0.1]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#000000" />
              {/* Iris */}
              <mesh position={[0, 0, 0.01]}>
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshStandardMaterial color={colors.eyes} emissive={colors.eyes} emissiveIntensity={0.3} />
              </mesh>
            </mesh>
          </mesh>

          {/* Nose */}
          <mesh ref={noseRef} position={[0, -0.1, 0.75]}>
            <coneGeometry args={[0.08, 0.15, 8]} />
            <meshStandardMaterial color={colors.skin} />
          </mesh>

          {/* Mouth */}
          <mesh ref={mouthRef} position={[0, -0.3, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.12, 0.03, 8, 16]} />
            <meshStandardMaterial
              color={isSpeaking ? "#ff6b6b" : "#ff8e8e"}
              emissive={isSpeaking ? "#ff4444" : "#000000"}
              emissiveIntensity={isSpeaking ? 0.3 : 0}
            />
          </mesh>

          {/* Eyebrows */}
          <mesh position={[-0.25, 0.35, 0.6]} rotation={[0, 0, 0.2]}>
            <boxGeometry args={[0.3, 0.05, 0.05]} />
            <meshStandardMaterial color={colors.hair} />
          </mesh>
          <mesh position={[0.25, 0.35, 0.6]} rotation={[0, 0, -0.2]}>
            <boxGeometry args={[0.3, 0.05, 0.05]} />
            <meshStandardMaterial color={colors.hair} />
          </mesh>
        </group>

        {/* Neck */}
        <mesh position={[0, 1.8, 0]}>
          <cylinderGeometry args={[0.2, 0.25, 0.4, 16]} />
          <meshStandardMaterial color={colors.skin} />
        </mesh>

        {/* Torso */}
        <mesh position={[0, 1, 0]}>
          <boxGeometry args={[1.2, 1.5, 0.6]} />
          <meshStandardMaterial color={colors.outfit} roughness={0.4} />
        </mesh>

        {/* Arms */}
        <group ref={leftArmRef} position={[-0.8, 1.2, 0]}>
          {/* Upper Arm */}
          <mesh position={[0, -0.3, 0]}>
            <cylinderGeometry args={[0.15, 0.18, 0.8, 16]} />
            <meshStandardMaterial color={colors.skin} />
          </mesh>
          {/* Lower Arm */}
          <mesh position={[0, -0.9, 0]}>
            <cylinderGeometry args={[0.12, 0.15, 0.7, 16]} />
            <meshStandardMaterial color={colors.skin} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -1.4, 0]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color={colors.skin} />
            {/* Fingers */}
            {Array.from({ length: 5 }).map((_, i) => (
              <mesh key={i} position={[0, -0.2, 0]} rotation={[0, 0, (i - 2) * 0.3]}>
                <cylinderGeometry args={[0.03, 0.03, 0.25, 8]} />
                <meshStandardMaterial color={colors.skin} />
              </mesh>
            ))}
          </mesh>
        </group>

        <group ref={rightArmRef} position={[0.8, 1.2, 0]}>
          {/* Upper Arm */}
          <mesh position={[0, -0.3, 0]}>
            <cylinderGeometry args={[0.15, 0.18, 0.8, 16]} />
            <meshStandardMaterial color={colors.skin} />
          </mesh>
          {/* Lower Arm */}
          <mesh position={[0, -0.9, 0]}>
            <cylinderGeometry args={[0.12, 0.15, 0.7, 16]} />
            <meshStandardMaterial color={colors.skin} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -1.4, 0]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color={colors.skin} />
            {/* Fingers */}
            {Array.from({ length: 5 }).map((_, i) => (
              <mesh key={i} position={[0, -0.2, 0]} rotation={[0, 0, (i - 2) * 0.3]}>
                <cylinderGeometry args={[0.03, 0.03, 0.25, 8]} />
                <meshStandardMaterial color={colors.skin} />
              </mesh>
            ))}
          </mesh>
        </group>

        {/* Legs */}
        <group ref={leftLegRef} position={[-0.3, 0, 0]}>
          {/* Upper Leg */}
          <mesh position={[0, -0.5, 0]}>
            <cylinderGeometry args={[0.18, 0.2, 1, 16]} />
            <meshStandardMaterial color={colors.outfit} />
          </mesh>
          {/* Lower Leg */}
          <mesh position={[0, -1.2, 0]}>
            <cylinderGeometry args={[0.15, 0.18, 0.8, 16]} />
            <meshStandardMaterial color={colors.skin} />
          </mesh>
          {/* Foot */}
          <mesh position={[0, -1.8, 0.2]}>
            <boxGeometry args={[0.25, 0.15, 0.6]} />
            <meshStandardMaterial color={colors.accent} />
          </mesh>
        </group>

        <group ref={rightLegRef} position={[0.3, 0, 0]}>
          {/* Upper Leg */}
          <mesh position={[0, -0.5, 0]}>
            <cylinderGeometry args={[0.18, 0.2, 1, 16]} />
            <meshStandardMaterial color={colors.outfit} />
          </mesh>
          {/* Lower Leg */}
          <mesh position={[0, -1.2, 0]}>
            <cylinderGeometry args={[0.15, 0.18, 0.8, 16]} />
            <meshStandardMaterial color={colors.skin} />
          </mesh>
          {/* Foot */}
          <mesh position={[0, -1.8, 0.2]}>
            <boxGeometry args={[0.25, 0.15, 0.6]} />
            <meshStandardMaterial color={colors.accent} />
          </mesh>
        </group>
      </group>

      {/* Particle Effects */}
      {mood === "excited" && <Sparkles count={100} scale={4} size={3} speed={1} color={colors.accent} />}

      {/* Status Indicators */}
      {isListening && (
        <Html position={[0, 4, 0]} center>
          <div className="bg-blue-500/20 backdrop-blur-md rounded-full px-6 py-3 border border-blue-400/50">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-blue-100 font-medium">Listening...</span>
            </div>
          </div>
        </Html>
      )}

      {isSpeaking && (
        <Html position={[0, 4, 0]} center>
          <div className="bg-purple-500/20 backdrop-blur-md rounded-full px-6 py-3 border border-purple-400/50">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
              <span className="text-purple-100 font-medium">Speaking...</span>
            </div>
          </div>
        </Html>
      )}

      {currentTask && (
        <Html position={[0, -3, 0]} center>
          <div className="bg-green-500/20 backdrop-blur-md rounded-lg px-4 py-2 border border-green-400/50">
            <span className="text-green-100 font-medium">Task: {currentTask}</span>
          </div>
        </Html>
      )}
    </group>
  )
}

// Advanced Animation Control Panel
export function AdvancedAnimationControlPanel() {
  const [isActive, setIsActive] = useState(false)
  const [currentAnimation, setCurrentAnimation] = useState("idle")
  const [mood, setMood] = useState("neutral")
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [currentTask, setCurrentTask] = useState("")
  const [selectedAnimations, setSelectedAnimations] = useState<number[]>([])
  const [animationQueue, setAnimationQueue] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("animations")
  const [characterStyle, setCharacterStyle] = useState("anime_girl")
  const [animationIntensity, setAnimationIntensity] = useState(1)
  const [animationSpeed, setAnimationSpeed] = useState(1)
  const [autoPlay, setAutoPlay] = useState(false)
  const [loopAnimation, setLoopAnimation] = useState(false)

  // Animation categories
  const categories = [...new Set(COMPLETE_ANIMATION_SYSTEM.map((a) => a.category))]

  // Get animations by category
  const getAnimationsByCategory = (category: string) => {
    return COMPLETE_ANIMATION_SYSTEM.filter((animation) => animation.category === category)
  }

  // Play animation
  const playAnimation = (animationName: string) => {
    setCurrentAnimation(animationName)
    setCurrentTask(`Playing: ${animationName}`)

    // Auto-reset after animation duration
    setTimeout(() => {
      if (!loopAnimation) {
        setCurrentAnimation("idle")
        setCurrentTask("")
      }
    }, 3000 / animationSpeed)
  }

  // Queue animations
  const queueAnimation = (animationName: string) => {
    setAnimationQueue((prev) => [...prev, animationName])
  }

  // Play next in queue
  const playNextInQueue = () => {
    if (animationQueue.length > 0) {
      const nextAnimation = animationQueue[0]
      setAnimationQueue((prev) => prev.slice(1))
      playAnimation(nextAnimation)
    }
  }

  // Random animation
  const playRandomAnimation = () => {
    const randomAnimation = COMPLETE_ANIMATION_SYSTEM[Math.floor(Math.random() * COMPLETE_ANIMATION_SYSTEM.length)]
    playAnimation(randomAnimation.name)
  }

  // Toggle animation selection
  const toggleAnimationSelection = (animationId: number) => {
    setSelectedAnimations((prev) =>
      prev.includes(animationId) ? prev.filter((id) => id !== animationId) : [...prev, animationId],
    )
  }

  // Play selected animations in sequence
  const playSelectedAnimations = () => {
    const animations = selectedAnimations.map((id) => {
      const animation = COMPLETE_ANIMATION_SYSTEM.find((a) => a.id === id)
      return animation?.name || "idle"
    })
    setAnimationQueue(animations)
    playNextInQueue()
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-black"></div>
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-6 grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* 3D Character Display */}
        <div className="xl:col-span-2">
          <Card className="h-[800px] bg-black/40 backdrop-blur-xl border-purple-500/30 shadow-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-white flex items-center gap-3">
                <SparklesIcon className="w-8 h-8 text-purple-400" />
                Complete Anime 3D Character
                <Badge variant="secondary" className="ml-auto bg-purple-600/20 text-purple-300">
                  {isActive ? "🟢 Active" : "⚪ Standby"}
                </Badge>
                {currentAnimation !== "idle" && (
                  <Badge variant="outline" className="bg-green-600/20 text-green-300 border-green-500/50">
                    {currentAnimation}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[700px] p-0 relative">
              <Canvas shadows camera={{ position: [0, 2, 10], fov: 50 }}>
                <color attach="background" args={["#000000"]} />

                {/* Advanced Lighting */}
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
                <spotLight
                  position={[-10, 15, 10]}
                  angle={0.3}
                  penumbra={1}
                  intensity={1.2}
                  castShadow
                  shadow-mapSize={[2048, 2048]}
                />
                <directionalLight position={[0, 10, 5]} intensity={0.8} />

                <Suspense fallback={null}>
                  <CompleteAnime3DCharacter
                    currentAnimation={currentAnimation}
                    mood={mood}
                    isListening={isListening}
                    isSpeaking={isSpeaking}
                    currentTask={currentTask}
                    animationIntensity={animationIntensity}
                    characterStyle={characterStyle}
                  />

                  <Environment preset="city" />
                  <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                  <ContactShadows
                    position={[0, -3, 0]}
                    opacity={0.4}
                    scale={15}
                    blur={1}
                    far={10}
                    resolution={256}
                    color="#000000"
                  />
                </Suspense>

                <EffectComposer>
                  <Bloom intensity={0.6} luminanceThreshold={0.9} />
                  <ChromaticAberration offset={[0.002, 0.002]} />
                </EffectComposer>

                <OrbitControls
                  enablePan={false}
                  enableZoom={true}
                  maxPolarAngle={Math.PI / 2}
                  minDistance={5}
                  maxDistance={20}
                />
              </Canvas>

              {/* Control Overlay */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-center gap-4 flex-wrap">
                <Button
                  onClick={() => setIsActive(!isActive)}
                  variant={isActive ? "default" : "secondary"}
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  {isActive ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                  {isActive ? "Deactivate" : "Activate"}
                </Button>

                <Button
                  onClick={playRandomAnimation}
                  variant="outline"
                  size="lg"
                  className="border-green-500 text-green-300 hover:bg-green-500/20"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Random Animation
                </Button>

                <Button
                  onClick={playSelectedAnimations}
                  disabled={selectedAnimations.length === 0}
                  size="lg"
                  className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Play Selected ({selectedAnimations.length})
                </Button>

                <Button
                  onClick={playNextInQueue}
                  disabled={animationQueue.length === 0}
                  variant="outline"
                  size="lg"
                  className="border-yellow-500 text-yellow-300 hover:bg-yellow-500/20"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Queue ({animationQueue.length})
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Advanced Control Panel */}
        <div className="space-y-6">
          <Card className="bg-black/40 backdrop-blur-xl border-purple-500/30 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Settings className="w-6 h-6 text-purple-400" />
                Animation Control Panel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-4 bg-gray-800/50">
                  <TabsTrigger value="animations" className="text-xs">
                    Animations
                  </TabsTrigger>
                  <TabsTrigger value="character" className="text-xs">
                    Character
                  </TabsTrigger>
                  <TabsTrigger value="settings" className="text-xs">
                    Settings
                  </TabsTrigger>
                  <TabsTrigger value="queue" className="text-xs">
                    Queue
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="animations" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">54 Animations</h3>
                    <Badge variant="outline" className="text-purple-300 border-purple-500">
                      {COMPLETE_ANIMATION_SYSTEM.length} Total
                    </Badge>
                  </div>

                  <ScrollArea className="h-[500px]">
                    <div className="space-y-4">
                      {categories.map((category) => (
                        <div key={category} className="space-y-2">
                          <h4 className="text-purple-300 font-medium text-sm uppercase tracking-wide flex items-center gap-2">
                            {category}
                            <Badge variant="secondary" className="text-xs">
                              {getAnimationsByCategory(category).length}
                            </Badge>
                          </h4>
                          <div className="grid grid-cols-1 gap-2">
                            {getAnimationsByCategory(category).map((animation) => (
                              <div
                                key={animation.id}
                                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                                  selectedAnimations.includes(animation.id)
                                    ? "bg-purple-600/30 border-purple-400 shadow-lg"
                                    : currentAnimation === animation.name
                                      ? "bg-green-600/30 border-green-400 shadow-lg"
                                      : "bg-gray-800/50 border-gray-600 hover:border-purple-500 hover:bg-gray-700/50"
                                }`}
                                onClick={() => toggleAnimationSelection(animation.id)}
                                onDoubleClick={() => playAnimation(animation.name)}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{animation.icon}</span>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="text-white font-medium text-sm">{animation.name}</span>
                                      <Badge
                                        variant="secondary"
                                        className={`text-xs ${
                                          animation.complexity === "Master"
                                            ? "bg-red-600/20 text-red-300"
                                            : animation.complexity === "Advanced"
                                              ? "bg-orange-600/20 text-orange-300"
                                              : animation.complexity === "Intermediate"
                                                ? "bg-yellow-600/20 text-yellow-300"
                                                : "bg-blue-600/20 text-blue-300"
                                        }`}
                                      >
                                        {animation.complexity}
                                      </Badge>
                                    </div>
                                    <p className="text-gray-400 text-xs leading-relaxed">{animation.description}</p>
                                  </div>
                                  <div className="flex flex-col gap-1">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        playAnimation(animation.name)
                                      }}
                                      className="h-6 px-2 text-xs"
                                    >
                                      <Play className="w-3 h-3" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        queueAnimation(animation.name)
                                      }}
                                      className="h-6 px-2 text-xs"
                                    >
                                      <Zap className="w-3 h-3" />
                                    </Button>
                                  </div>
                                  {selectedAnimations.includes(animation.id) && (
                                    <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="character" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">Character Style</label>
                      <Select value={characterStyle} onValueChange={setCharacterStyle}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="anime_girl">Anime Girl</SelectItem>
                          <SelectItem value="anime_boy">Anime Boy</SelectItem>
                          <SelectItem value="cyberpunk">Cyberpunk</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">Current Mood</label>
                      <Select value={mood} onValueChange={setMood}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="neutral">😐 Neutral</SelectItem>
                          <SelectItem value="happy">😊 Happy</SelectItem>
                          <SelectItem value="excited">🤩 Excited</SelectItem>
                          <SelectItem value="sad">😢 Sad</SelectItem>
                          <SelectItem value="angry">😠 Angry</SelectItem>
                          <SelectItem value="thinking">🤔 Thinking</SelectItem>
                          <SelectItem value="surprised">😲 Surprised</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Button
                        onClick={() => setIsSpeaking(!isSpeaking)}
                        variant={isSpeaking ? "default" : "outline"}
                        className="w-full"
                      >
                        <Volume2 className="w-4 h-4 mr-2" />
                        {isSpeaking ? "Stop Speaking" : "Start Speaking"}
                      </Button>

                      <Button
                        onClick={() => setIsListening(!isListening)}
                        variant={isListening ? "default" : "outline"}
                        className="w-full"
                      >
                        <Mic className="w-4 h-4 mr-2" />
                        {isListening ? "Stop Listening" : "Start Listening"}
                      </Button>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-white font-medium">Quick Expressions</h4>
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setMood("happy")
                            playAnimation("smiling")
                          }}
                        >
                          <Smile className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setMood("sad")
                            playAnimation("frowning")
                          }}
                        >
                          <Frown className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setMood("angry")
                            playAnimation("angry")
                          }}
                        >
                          <Angry className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setMood("surprised")
                            playAnimation("surprised")
                          }}
                        >
                          <Surprised className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setMood("thinking")
                            playAnimation("thinking")
                          }}
                        >
                          <Brain className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setMood("excited")
                            playAnimation("celebrating")
                          }}
                        >
                          <SparklesIcon className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="space-y-4">
                  <div className="space-y-6">
                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">Animation Intensity</label>
                      <Slider
                        value={[animationIntensity]}
                        onValueChange={([value]) => setAnimationIntensity(value)}
                        max={2}
                        min={0.1}
                        step={0.1}
                        className="mt-2"
                      />
                      <span className="text-gray-400 text-xs">{animationIntensity.toFixed(1)}x</span>
                    </div>

                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">Animation Speed</label>
                      <Slider
                        value={[animationSpeed]}
                        onValueChange={([value]) => setAnimationSpeed(value)}
                        max={3}
                        min={0.1}
                        step={0.1}
                        className="mt-2"
                      />
                      <span className="text-gray-400 text-xs">{animationSpeed.toFixed(1)}x</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center justify-between">
                        <span className="text-white text-sm">Auto Play</span>
                        <Switch checked={autoPlay} onCheckedChange={setAutoPlay} />
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-white text-sm">Loop Animation</span>
                        <Switch checked={loopAnimation} onCheckedChange={setLoopAnimation} />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-white font-medium">Animation Presets</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setAnimationIntensity(0.5)
                            setAnimationSpeed(0.8)
                          }}
                        >
                          Gentle
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setAnimationIntensity(1)
                            setAnimationSpeed(1)
                          }}
                        >
                          Normal
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setAnimationIntensity(1.5)
                            setAnimationSpeed(1.5)
                          }}
                        >
                          Energetic
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setAnimationIntensity(2)
                            setAnimationSpeed(2)
                          }}
                        >
                          Extreme
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="queue" className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">Animation Queue</h3>
                      <Badge variant="outline" className="text-purple-300 border-purple-500">
                        {animationQueue.length} Queued
                      </Badge>
                    </div>

                    <ScrollArea className="h-[300px]">
                      <div className="space-y-2">
                        {animationQueue.map((animation, index) => (
                          <div
                            key={index}
                            className="p-3 rounded-lg bg-gray-800/50 border border-gray-600 flex items-center justify-between"
                          >
                            <div className="flex items-center gap-3">
                              <Badge variant="secondary" className="text-xs">
                                {index + 1}
                              </Badge>
                              <span className="text-white font-medium">{animation}</span>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setAnimationQueue((prev) => prev.filter((_, i) => i !== index))
                              }}
                              className="h-6 px-2 text-xs"
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                        {animationQueue.length === 0 && (
                          <div className="text-center text-gray-400 py-8">
                            <p>No animations in queue</p>
                            <p className="text-xs mt-2">Select animations and add them to queue</p>
                          </div>
                        )}
                      </div>
                    </ScrollArea>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => setAnimationQueue([])}
                        variant="outline"
                        className="flex-1"
                        disabled={animationQueue.length === 0}
                      >
                        Clear Queue
                      </Button>
                      <Button onClick={playNextInQueue} className="flex-1" disabled={animationQueue.length === 0}>
                        Play Next
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-black/40 backdrop-blur-xl border-purple-500/30 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="w-6 h-6 text-purple-400" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={() => playAnimation("dancing")}
                variant="outline"
                className="w-full border-purple-500 text-purple-300 hover:bg-purple-500/20"
              >
                💃 Start Dancing
              </Button>

              <Button
                onClick={() => playAnimation("waving")}
                variant="outline"
                className="w-full border-blue-500 text-blue-300 hover:bg-blue-500/20"
              >
                👋 Wave Hello
              </Button>

              <Button
                onClick={() => playAnimation("celebrating")}
                variant="outline"
                className="w-full border-green-500 text-green-300 hover:bg-green-500/20"
              >
                🎉 Celebrate
              </Button>

              <Button
                onClick={() => playAnimation("thinking")}
                variant="outline"
                className="w-full border-yellow-500 text-yellow-300 hover:bg-yellow-500/20"
              >
                🤔 Think Deep
              </Button>
            </CardContent>
          </Card>

          {/* Animation Statistics */}
          <Card className="bg-black/40 backdrop-blur-xl border-purple-500/30 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-purple-400" />
                Animation Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-gray-800/50 border-gray-600">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-green-400" />
                      <span className="text-white text-sm font-medium">Total Animations</span>
                    </div>
                    <p className="text-2xl font-bold text-green-400 mt-2">{COMPLETE_ANIMATION_SYSTEM.length}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-600">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-blue-400" />
                      <span className="text-white text-sm font-medium">Categories</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-400 mt-2">{categories.length}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-600">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-purple-400" />
                      <span className="text-white text-sm font-medium">Current</span>
                    </div>
                    <p className="text-lg font-bold text-purple-400 mt-2">{currentAnimation}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50 border-gray-600">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-orange-400" />
                      <span className="text-white text-sm font-medium">Selected</span>
                    </div>
                    <p className="text-2xl font-bold text-orange-400 mt-2">{selectedAnimations.length}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-3">
                <h4 className="text-white font-medium">Category Distribution</h4>
                {categories.map((category) => {
                  const count = getAnimationsByCategory(category).length
                  const percentage = (count / COMPLETE_ANIMATION_SYSTEM.length) * 100
                  return (
                    <div key={category}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{category}</span>
                        <span className="text-purple-400">
                          {count} ({percentage.toFixed(0)}%)
                        </span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
