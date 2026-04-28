import type { Metadata } from "next"
import PageHeader from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Terms & Conditions | DevBits",
  description: "Terms and conditions for using the DevBits platform.",
}

export default function TermsPage() {
  return (
    <div className="container max-w-4xl py-10 animate-fade-in">
      <PageHeader title="Terms & Conditions" description="Last updated: May 14, 2025" className="mb-8" />

      <Card>
        <CardContent className="p-6 sm:p-8 prose prose-slate dark:prose-invert max-w-none">
          <p className="text-muted-foreground">
            These Terms & Conditions ("Terms") govern your access to and use of DevBits, including any content,
            functionality, and services offered on or through our website and mobile applications (the "Platform").
          </p>

          <Separator className="my-6" />

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Acceptance of Terms</h2>
            <p>
              By accessing or using the Platform, you agree to be bound by these Terms. If you do not agree to these
              Terms, you must not access or use the Platform.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Eligibility</h2>
            <p>
              You must be at least 13 years old to use the Platform. By using the Platform, you represent and warrant
              that:
            </p>
            <ul>
              <li>You are at least 13 years old</li>
              <li>You have the legal capacity to enter into these Terms</li>
              <li>You will comply with these Terms and all applicable laws</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Account Registration</h2>
            <p>
              To access certain features of the Platform, you must register for an account. When you register, you agree
              to:
            </p>
            <ul>
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Promptly update your account information as needed</li>
              <li>Be responsible for all activities that occur under your account</li>
            </ul>
            <p>
              We reserve the right to suspend or terminate your account if we suspect unauthorized access or violation
              of these Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">User Content</h2>
            <p>
              You retain ownership of any content you post on the Platform ("User Content"). By posting User Content,
              you grant us a non-exclusive, transferable, sub-licensable, royalty-free, worldwide license to use,
              modify, publicly display, reproduce, and distribute your User Content in connection with the Platform.
            </p>
            <p>You represent and warrant that:</p>
            <ul>
              <li>You own or have the necessary rights to your User Content</li>
              <li>Your User Content does not violate the rights of any third party</li>
              <li>Your User Content complies with these Terms and all applicable laws</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Prohibited Conduct</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the Platform for any illegal purpose</li>
              <li>Post content that is harmful, abusive, or violates others' rights</li>
              <li>Impersonate any person or entity</li>
              <li>Interfere with the proper functioning of the Platform</li>
              <li>Attempt to gain unauthorized access to the Platform</li>
              <li>Use automated means to access or collect data from the Platform</li>
              <li>Sell, license, or exploit the Platform or its content</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Intellectual Property</h2>
            <p>
              The Platform and its original content, features, and functionality are owned by DevBits and are protected
              by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify,
              create derivative works of, publicly display, or exploit any portion of the Platform without our prior
              written consent.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Termination</h2>
            <p>
              We may terminate or suspend your account and access to the Platform at our sole discretion, without
              notice, for any reason, including if you breach these Terms. Upon termination, your right to use the
              Platform will immediately cease.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Disclaimer of Warranties</h2>
            <p>
              THE PLATFORM IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR
              IMPLIED. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, INCLUDING IMPLIED WARRANTIES
              OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Limitation of Liability</h2>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL DEVBITS BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
              SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THE PLATFORM.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the State of California,
              without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-primary">Changes to Terms</h2>
            <p>
              We may revise these Terms at any time by updating this page. By continuing to use the Platform after those
              revisions become effective, you agree to be bound by the revised Terms.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  )
}
