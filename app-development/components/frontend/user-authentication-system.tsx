"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Github,
  Chrome,
  Shield,
  CheckCircle,
  AlertCircle,
  LogIn,
  UserPlus,
  Settings,
} from "lucide-react"

interface UserType {
  id: string
  email: string
  username: string
  firstName: string
  lastName: string
  avatar?: string
  role: "student" | "instructor" | "admin"
  isVerified: boolean
  twoFactorEnabled: boolean
  lastLogin: Date
  createdAt: Date
  preferences: {
    theme: "light" | "dark" | "system"
    notifications: boolean
    publicProfile: boolean
  }
}

interface AuthState {
  isAuthenticated: boolean
  user: UserType | null
  loading: boolean
  error: string | null
}

export default function UserAuthenticationSystem() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null,
  })

  const [activeTab, setActiveTab] = useState("login")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [twoFactorCode, setTwoFactorCode] = useState("")
  const [showTwoFactor, setShowTwoFactor] = useState(false)

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })

  const [registerForm, setRegisterForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  })

  const [resetForm, setResetForm] = useState({
    email: "",
  })

  // Mock user data
  const mockUser: UserType = {
    id: "1",
    email: "john.doe@example.com",
    username: "johndoe",
    firstName: "John",
    lastName: "Doe",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "instructor",
    isVerified: true,
    twoFactorEnabled: true,
    lastLogin: new Date(),
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    preferences: {
      theme: "light",
      notifications: true,
      publicProfile: true,
    },
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthState((prev) => ({ ...prev, loading: true, error: null }))

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      if (loginForm.email === "demo@example.com" && loginForm.password === "password") {
        if (mockUser.twoFactorEnabled) {
          setShowTwoFactor(true)
          setAuthState((prev) => ({ ...prev, loading: false }))
          return
        }

        setAuthState({
          isAuthenticated: true,
          user: mockUser,
          loading: false,
          error: null,
        })
      } else {
        throw new Error("Invalid credentials")
      }
    } catch (error) {
      setAuthState((prev) => ({
        ...prev,
        loading: false,
        error: "Invalid email or password",
      }))
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthState((prev) => ({ ...prev, loading: true, error: null }))

    try {
      // Validation
      if (registerForm.password !== registerForm.confirmPassword) {
        throw new Error("Passwords do not match")
      }

      if (!registerForm.agreeToTerms) {
        throw new Error("Please agree to the terms and conditions")
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const newUser: UserType = {
        ...mockUser,
        id: Date.now().toString(),
        email: registerForm.email,
        username: registerForm.username,
        firstName: registerForm.firstName,
        lastName: registerForm.lastName,
        isVerified: false,
        role: "student",
      }

      setAuthState({
        isAuthenticated: true,
        user: newUser,
        loading: false,
        error: null,
      })
    } catch (error) {
      setAuthState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : "Registration failed",
      }))
    }
  }

  const handleTwoFactorVerification = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthState((prev) => ({ ...prev, loading: true }))

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (twoFactorCode === "123456") {
        setAuthState({
          isAuthenticated: true,
          user: mockUser,
          loading: false,
          error: null,
        })
        setShowTwoFactor(false)
      } else {
        throw new Error("Invalid verification code")
      }
    } catch (error) {
      setAuthState((prev) => ({
        ...prev,
        loading: false,
        error: "Invalid verification code",
      }))
    }
  }

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthState((prev) => ({ ...prev, loading: true, error: null }))

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      alert("Password reset email sent!")
      setActiveTab("login")
    } catch (error) {
      setAuthState((prev) => ({
        ...prev,
        error: "Failed to send reset email",
      }))
    } finally {
      setAuthState((prev) => ({ ...prev, loading: false }))
    }
  }

  const handleSocialLogin = async (provider: "google" | "github") => {
    setAuthState((prev) => ({ ...prev, loading: true, error: null }))

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setAuthState({
        isAuthenticated: true,
        user: { ...mockUser, email: `user@${provider}.com` },
        loading: false,
        error: null,
      })
    } catch (error) {
      setAuthState((prev) => ({
        ...prev,
        loading: false,
        error: `${provider} login failed`,
      }))
    }
  }

  const handleLogout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
      loading: false,
      error: null,
    })
    setShowTwoFactor(false)
    setTwoFactorCode("")
  }

  if (authState.isAuthenticated && authState.user) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <User className="w-6 h-6" />
            User Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* User Profile */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <Avatar className="w-16 h-16">
              <AvatarImage src={authState.user.avatar || "/placeholder.svg"} />
              <AvatarFallback>
                {authState.user.firstName[0]}
                {authState.user.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-xl font-semibold">
                {authState.user.firstName} {authState.user.lastName}
              </h3>
              <p className="text-gray-600">@{authState.user.username}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant={authState.user.role === "instructor" ? "default" : "secondary"}>
                  {authState.user.role}
                </Badge>
                {authState.user.isVerified && (
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
                {authState.user.twoFactorEnabled && (
                  <Badge variant="outline" className="text-blue-600 border-blue-600">
                    <Shield className="w-3 h-3 mr-1" />
                    2FA
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Account Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {Math.floor((Date.now() - authState.user.createdAt.getTime()) / (1000 * 60 * 60 * 24))}
              </div>
              <div className="text-sm text-gray-600">Days Active</div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">{authState.user.lastLogin.toLocaleDateString()}</div>
              <div className="text-sm text-gray-600">Last Login</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              <Settings className="w-4 h-4 mr-2" />
              Account Settings
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (showTwoFactor) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-6 h-6" />
            Two-Factor Authentication
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleTwoFactorVerification} className="space-y-4">
            <div>
              <Label htmlFor="twoFactorCode">Enter verification code</Label>
              <Input
                id="twoFactorCode"
                type="text"
                value={twoFactorCode}
                onChange={(e) => setTwoFactorCode(e.target.value)}
                placeholder="123456"
                maxLength={6}
                className="text-center text-lg tracking-widest"
              />
              <p className="text-sm text-gray-600 mt-1">Enter the 6-digit code from your authenticator app</p>
            </div>

            {authState.error && (
              <div className="flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                {authState.error}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={authState.loading}>
              {authState.loading ? "Verifying..." : "Verify"}
            </Button>

            <Button type="button" variant="outline" className="w-full" onClick={() => setShowTwoFactor(false)}>
              Back to Login
            </Button>
          </form>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center">Welcome to Teach in Public</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
            <TabsTrigger value="reset">Reset</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter your email"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={loginForm.password}
                    onChange={(e) => setLoginForm((prev) => ({ ...prev, password: e.target.value }))}
                    placeholder="Enter your password"
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {authState.error && (
                <div className="flex items-center gap-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {authState.error}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={authState.loading}>
                {authState.loading ? "Signing in..." : "Sign In"}
                <LogIn className="w-4 h-4 ml-2" />
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => handleSocialLogin("google")} disabled={authState.loading}>
                <Chrome className="w-4 h-4 mr-2" />
                Google
              </Button>
              <Button variant="outline" onClick={() => handleSocialLogin("github")} disabled={authState.loading}>
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
            </div>

            <div className="text-center text-sm text-gray-600">
              Demo: Use email "demo@example.com" and password "password"
            </div>
          </TabsContent>

          <TabsContent value="register" className="space-y-4">
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={registerForm.firstName}
                    onChange={(e) => setRegisterForm((prev) => ({ ...prev, firstName: e.target.value }))}
                    placeholder="John"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={registerForm.lastName}
                    onChange={(e) => setRegisterForm((prev) => ({ ...prev, lastName: e.target.value }))}
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="username">Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="username"
                    value={registerForm.username}
                    onChange={(e) => setRegisterForm((prev) => ({ ...prev, username: e.target.value }))}
                    placeholder="johndoe"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="registerEmail">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="registerEmail"
                    type="email"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="john@example.com"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="registerPassword">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="registerPassword"
                    type={showPassword ? "text" : "password"}
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm((prev) => ({ ...prev, password: e.target.value }))}
                    placeholder="Create a strong password"
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div>
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={registerForm.confirmPassword}
                    onChange={(e) => setRegisterForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                    placeholder="Confirm your password"
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {authState.error && (
                <div className="flex items-center gap-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {authState.error}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={authState.loading}>
                {authState.loading ? "Creating account..." : "Create Account"}
                <UserPlus className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="reset" className="space-y-4">
            <form onSubmit={handlePasswordReset} className="space-y-4">
              <div>
                <Label htmlFor="resetEmail">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="resetEmail"
                    type="email"
                    value={resetForm.email}
                    onChange={(e) => setResetForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter your email"
                    className="pl-10"
                    required
                  />
                </div>
                <p className="text-sm text-gray-600 mt-1">We'll send you a link to reset your password</p>
              </div>

              {authState.error && (
                <div className="flex items-center gap-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {authState.error}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={authState.loading}>
                {authState.loading ? "Sending..." : "Send Reset Link"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
