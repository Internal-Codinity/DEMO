import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Two-Factor Authentication | DevBits",
  description: "Verify your identity with two-factor authentication",
}

export default function TwoFactorPage() {
  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Two-Factor Authentication</h1>
          <p className="text-sm text-muted-foreground">Enter the code from your authenticator app</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Verification Code</CardTitle>
            <CardDescription>Please enter the 6-digit code from your authenticator app</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-6 gap-2">
              {[...Array(6)].map((_, i) => (
                <Input
                  key={i}
                  className="h-12 text-center text-lg"
                  maxLength={1}
                  inputMode="numeric"
                  pattern="[0-9]*"
                />
              ))}
            </div>
            <Button className="w-full mt-2">Verify</Button>
          </CardContent>
          <CardFooter className="flex flex-col">
            <p className="mt-2 text-xs text-center text-muted-foreground">
              Lost access to your authenticator app?{" "}
              <Link href="/auth/recovery-codes" className="text-primary hover:underline">
                Use recovery code
              </Link>
            </p>
            <p className="mt-2 text-xs text-center text-muted-foreground">
              <Link href="/auth/login" className="text-primary hover:underline inline-flex items-center">
                <ArrowLeft className="mr-1 h-3 w-3" />
                Back to login
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
