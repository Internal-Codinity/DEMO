import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Download, FileText, ShieldCheck } from "lucide-react"

export default function LegalPage() {
  const legalDocuments = [
    {
      title: "API Terms of Use",
      description: "Terms and conditions for using our API",
      lastUpdated: "May 1, 2023",
      version: "v2.1",
      url: "#",
    },
    {
      title: "Privacy Policy",
      description: "How we collect, use, and protect your data",
      lastUpdated: "April 15, 2023",
      version: "v3.0",
      url: "#",
    },
    {
      title: "Data Processing Agreement",
      description: "Terms for processing personal data",
      lastUpdated: "March 10, 2023",
      version: "v1.5",
      url: "#",
    },
    {
      title: "Acceptable Use Policy",
      description: "Guidelines for acceptable use of our services",
      lastUpdated: "February 20, 2023",
      version: "v2.0",
      url: "#",
    },
    {
      title: "Service Level Agreement",
      description: "Our commitments to service availability and support",
      lastUpdated: "January 5, 2023",
      version: "v1.2",
      url: "#",
    },
  ];

  const complianceFaqs = [
    {
      question: "How does your platform comply with GDPR?",
      answer: "Our platform is designed with GDPR compliance in mind. We provide tools for data subject access requests, data portability, and the right to be forgotten. We also offer data processing agreements and maintain records of processing activities.",
    },
    {
      question: "Is your platform CCPA compliant?",
      answer: "Yes, our platform complies with the California Consumer Privacy Act (CCPA). We provide mechanisms for users to opt-out of data sales, access their personal information, and request deletion of their data.",
    },
    {
      question: "How do you handle data residency requirements?",
      answer: "We offer regional data centers in the US, EU, and Asia-Pacific regions to help you meet data residency requirements. You can choose where your data is stored and processed.",
    },
    {
      question: "What security certifications do you have?",
      answer: "Our platform is SOC 2 Type II certified and complies with ISO 27001 standards. We undergo regular security audits and penetration testing to ensure the security of our systems.",
    },
    {
      question: "How do you handle data breaches?",
      answer: "We have a comprehensive incident response plan in place. In the event of a data breach, we will notify affected customers within 72 hours and provide support for any required regulatory notifications.",
    },
  ];

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Legal & Compliance</h1>
        <p className="text-xl text-muted-foreground">
          Important legal information and compliance resources
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Legal Documents</CardTitle>
              <CardDescription>
                Terms of service, privacy policies, and other legal documents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {legalDocuments.map((doc) => (
                  <div key={doc.title} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-medium">{doc.title}</h3>
                      <Badge variant="outline">{doc.version}</Badge>
                    </div>
                    <p className="text-muted-foreground mb-3">{doc.description}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Last updated: {doc.lastUpdated}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <a href={doc.url} target="_blank" rel="noopener noreferrer">
                            <FileText className="h-4 w-4 mr-1" />
                            View
                          </a>
                        </Button>
                        <Button size="sm" asChild>
                          <a href={`${doc.url}/download`} download>
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Compliance Resources</CardTitle>
              <CardDescription>
                Resources to help you comply with regulations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="gdpr">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="gdpr">GDPR</TabsTrigger>
                  <TabsTrigger value="ccpa">CCPA</TabsTrigger>
                  <TabsTrigger value="hipaa">HIPAA</TabsTrigger>
                </TabsList>
                
                <TabsContent value="gdpr" className="space-y-4">
                  <div className="flex items-start">
                    <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center mr-4 shrink-0">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg mb-1">General Data Protection Regulation (GDPR)</h3>
                      <p className="text-muted-foreground mb-3">
                        The GDPR is a regulation in EU law on data protection and privacy for all individuals within the European Union and the European Economic Area.
                      </p>
                      <div className="space-y-3">
                        <div className="border rounded-lg p-3">
                          <h4 className="font-medium mb-1">Data Processing Agreement (DPA)</h4>
                          <p className="text-sm text-muted-foreground mb-2">
                            Our DPA outlines how we process personal data on your behalf in compliance with GDPR requirements.
                          </p>
                          <Button variant="outline" size="sm" asChild>
                            <a href="#">
                              <Download className="h-4 w-4 mr-1" />
                              Download DPA
                            </a>
                          </Button>
                        </div>
                        
                        <div className="border rounded-lg p-3">
                          <h4 className="font-medium mb-1">Data Subject Rights</h4>
                          <p className="text-sm text-muted-foreground mb-2">
                            Learn how our platform helps you fulfill data subject rights requests, including access, rectification, and erasure.
                          </p>
                          <Button variant="outline" size="sm" asChild>
                            <a href="#">
                              <FileText className="h-4 w-4 mr-1" />
                              View Guide
                            </a>
                          </Button>
                        </div>
                        
                        <div className="border rounded-lg p-3">
                          <h4 className="font-medium mb-1">Data Breach Notification</h4>
                          <p className="text-sm text-muted-foreground mb-2">
                            Our process for notifying customers of data breaches in compliance with GDPR requirements.
                          </p>
                          <Button\
