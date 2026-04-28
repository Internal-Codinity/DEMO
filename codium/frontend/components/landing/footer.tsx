import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Github,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  Download,
  Globe,
  Shield,
  BookOpen,
  Code,
  Users,
  MessageSquare,
  HelpCircle,
  FileText,
  Heart,
} from "lucide-react"

const footerLinks = [
  {
    title: "Product",
    links: [
      { name: "Download", href: "/download", icon: Download },
      { name: "Premium", href: "/premium", icon: Heart },
      { name: "Status", href: "/status", icon: Shield },
      { name: "App Directory", href: "/app-directory", icon: Globe },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about", icon: Users },
      { name: "Jobs", href: "/jobs", icon: BookOpen },
      { name: "Brand", href: "/brand", icon: Heart },
      { name: "Newsroom", href: "/newsroom", icon: MessageSquare },
      { name: "College", href: "/college", icon: BookOpen },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Support", href: "/support", icon: HelpCircle },
      { name: "Safety", href: "/safety", icon: Shield },
      { name: "Blog", href: "/blog", icon: FileText },
      { name: "StreamKit", href: "/streamkit", icon: Code },
      { name: "Creators", href: "/creators", icon: Users },
      { name: "Community", href: "/community", icon: Users },
      { name: "Developers", href: "/developers", icon: Code },
      { name: "Quests", href: "/quests", icon: BookOpen },
    ],
  },
  {
    title: "Policies",
    links: [
      { name: "Terms", href: "/legal/terms", icon: FileText },
      { name: "Privacy", href: "/legal/privacy", icon: Shield },
      { name: "Cookie Settings", href: "/legal/cookies", icon: Shield },
      { name: "Guidelines", href: "/legal/guidelines", icon: FileText },
      { name: "Acknowledgements", href: "/legal/acknowledgements", icon: Heart },
      { name: "Licenses", href: "/legal/licenses", icon: FileText },
      { name: "Company Information", href: "/legal/company", icon: Users },
    ],
  },
]

const socialLinks = [
  { name: "GitHub", href: "https://github.com", icon: Github },
  { name: "Twitter", href: "https://twitter.com", icon: Twitter },
  { name: "Instagram", href: "https://instagram.com", icon: Instagram },
  { name: "Facebook", href: "https://facebook.com", icon: Facebook },
  { name: "YouTube", href: "https://youtube.com", icon: Youtube },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerLinks.map((section, i) => (
            <div key={i}>
              <h3 className="font-bold text-gray-900 mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-purple-600 transition-colors flex items-center gap-2"
                    >
                      <link.icon className="h-4 w-4" />
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <code className="text-white font-bold text-lg">{"</>"}</code>
              </div>
              <span className="font-bold text-xl">DevBits</span>
            </div>

            <div className="flex items-center gap-4">
              {socialLinks.map((social, i) => (
                <Button key={i} variant="ghost" size="icon" asChild>
                  <Link href={social.href} target="_blank" rel="noopener noreferrer">
                    <social.icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} DevBits, Inc. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
