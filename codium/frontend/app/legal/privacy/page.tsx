import type { Metadata } from "next"
import PageHeader from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Privacy Policy | DevBits",
  description: "Learn how DevBits collects, uses, and protects your personal information.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="container max-w-4xl py-10 animate-fade-in">
      <PageHeader title="Privacy Policy" description="Last updated: May 14, 2025" className="mb-8" />

      <Card>
        <CardContent className="p-6 sm:p-8 prose prose-slate dark:prose-invert max-w-none">
          <p className="text-muted-foreground">
            At DevBits, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and
            safeguard your information when you use our platform.
          </p>

          <Separator className="my-6" />

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Information We Collect</h2>
            <p>We collect information that you provide directly to us when you:</p>
            <ul>
              <li>Create an account and set up your profile</li>
              <li>Post content ("Bits") on our platform</li>
              <li>Interact with other users' content</li>
              <li>Communicate with us or other users</li>
              <li>Participate in surveys or promotions</li>
            </ul>

            <p className="mt-4">This information may include:</p>
            <ul>
              <li>Personal identifiers (name, email address, username)</li>
              <li>Profile information (bio, avatar, skills, education)</li>
              <li>Content you post (Bits, comments, likes)</li>
              <li>Communications with other users</li>
              <li>Technical data (IP address, browser type, device information)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide, maintain, and improve our services</li>
              <li>Create and maintain your account</li>
              <li>Process transactions</li>
              <li>Send you technical notices and support messages</li>
              <li>Respond to your comments and questions</li>
              <li>Develop new products and services</li>
              <li>Personalize your experience</li>
              <li>Monitor and analyze usage patterns</li>
              <li>Protect against malicious or unauthorized activity</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Sharing Your Information</h2>
            <p>We may share information about you in the following circumstances:</p>
            <ul>
              <li>With other users according to your privacy settings</li>
              <li>With service providers who perform services on our behalf</li>
              <li>For legal purposes when we believe disclosure is necessary</li>
              <li>In connection with a merger, sale, or acquisition</li>
            </ul>
            <p>We do not sell your personal information to third parties.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Your Rights and Choices</h2>
            <p>Depending on your location, you may have certain rights regarding your personal information:</p>
            <ul>
              <li>Access and review your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Delete your personal information</li>
              <li>Export your data in a portable format</li>
              <li>Opt-out of certain data collection and sharing</li>
              <li>Withdraw consent where applicable</li>
            </ul>
            <p>
              To exercise these rights, please visit our{" "}
              <a href="/legal/data-requests" className="text-primary hover:underline">
                Data Requests
              </a>{" "}
              page or contact us at privacy@devbits.com.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information
              against unauthorized access, accidental loss, or destruction. However, no method of transmission over the
              Internet or electronic storage is 100% secure, so we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">International Data Transfers</h2>
            <p>
              Your information may be transferred to, and processed in, countries other than the country in which you
              reside. These countries may have data protection laws that are different from the laws of your country. We
              take steps to ensure that your information receives an adequate level of protection in the countries in
              which we process it.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Children's Privacy</h2>
            <p>
              Our services are not directed to children under the age of 13. We do not knowingly collect personal
              information from children under 13. If you believe we have collected information from a child under 13,
              please contact us immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new
              Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy
              Policy periodically for any changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-primary">Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at:</p>
            <p className="mt-2">
              Email: privacy@devbits.com
              <br />
              Address: 123 Developer Way, Coder City, 94043
              <br />
              Phone: (555) 123-4567
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  )
}
