import type { Metadata } from "next"
import PageHeader from "@/components/ui/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export const metadata: Metadata = {
  title: "Cookie Policy | DevBits",
  description: "Learn how DevBits uses cookies and similar technologies.",
}

export default function CookiePolicyPage() {
  return (
    <div className="container max-w-4xl py-10 animate-fade-in">
      <PageHeader title="Cookie Policy" description="Last updated: May 14, 2025" className="mb-8" />

      <Card>
        <CardContent className="p-6 sm:p-8 prose prose-slate dark:prose-invert max-w-none">
          <p className="text-muted-foreground">
            This Cookie Policy explains how DevBits uses cookies and similar technologies to recognize you when you
            visit our platform. It explains what these technologies are and why we use them, as well as your rights to
            control our use of them.
          </p>

          <Separator className="my-6" />

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">What Are Cookies?</h2>
            <p>
              Cookies are small data files that are placed on your computer or mobile device when you visit a website.
              Cookies are widely used by website owners to make their websites work, or to work more efficiently, as
              well as to provide reporting information.
            </p>
            <p>
              Cookies set by the website owner (in this case, DevBits) are called "first-party cookies." Cookies set by
              parties other than the website owner are called "third-party cookies." Third-party cookies enable
              third-party features or functionality to be provided on or through the website (e.g., advertising,
              interactive content, and analytics).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Types of Cookies We Use</h2>
            <p>We use the following types of cookies:</p>

            <Table className="mt-4">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Type of Cookie</TableHead>
                  <TableHead>Purpose</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Essential Cookies</TableCell>
                  <TableCell>
                    These cookies are necessary for the website to function and cannot be switched off. They are usually
                    only set in response to actions made by you which amount to a request for services, such as setting
                    your privacy preferences, logging in, or filling in forms.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Performance Cookies</TableCell>
                  <TableCell>
                    These cookies allow us to count visits and traffic sources so we can measure and improve the
                    performance of our site. They help us to know which pages are the most and least popular and see how
                    visitors move around the site.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Functionality Cookies</TableCell>
                  <TableCell>
                    These cookies enable the website to provide enhanced functionality and personalization. They may be
                    set by us or by third-party providers whose services we have added to our pages.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Targeting Cookies</TableCell>
                  <TableCell>
                    These cookies may be set through our site by our advertising partners. They may be used by those
                    companies to build a profile of your interests and show you relevant advertisements on other sites.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">How Can You Control Cookies?</h2>
            <p>
              You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject
              cookies, you may still use our website though your access to some functionality and areas of our website
              may be restricted. As the means by which you can refuse cookies through your web browser controls vary
              from browser to browser, you should visit your browser's help menu for more information.
            </p>
            <p>
              In addition, most advertising networks offer you a way to opt out of targeted advertising. If you would
              like to find out more information, please visit{" "}
              <a href="http://www.aboutads.info/choices/" className="text-primary hover:underline">
                http://www.aboutads.info/choices/
              </a>{" "}
              or{" "}
              <a href="http://www.youronlinechoices.com" className="text-primary hover:underline">
                http://www.youronlinechoices.com
              </a>
              .
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Cookie Preferences</h2>
            <p>
              You can manage your cookie preferences at any time by clicking on "Cookie Settings" in the footer of our
              website. This will allow you to:
            </p>
            <ul>
              <li>Accept all cookies</li>
              <li>Reject all non-essential cookies</li>
              <li>Customize your cookie preferences</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-primary">Updates to This Cookie Policy</h2>
            <p>
              We may update this Cookie Policy from time to time in order to reflect, for example, changes to the
              cookies we use or for other operational, legal, or regulatory reasons. Please therefore revisit this
              Cookie Policy regularly to stay informed about our use of cookies and related technologies.
            </p>
            <p>The date at the top of this Cookie Policy indicates when it was last updated.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-primary">Contact Us</h2>
            <p>If you have any questions about our use of cookies or other technologies, please contact us at:</p>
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
