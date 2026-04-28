import nodemailer from "nodemailer"

interface EmailOptions {
  to: string
  subject: string
  text?: string
  html?: string
  attachments?: Array<{
    filename: string
    content: Buffer
    contentType: string
  }>
}

class EmailService {
  private transporter: nodemailer.Transporter

  constructor() {
    this.transporter = nodemailer.createTransporter({
      host: process.env.SMTP_HOST,
      port: Number.parseInt(process.env.SMTP_PORT || "587"),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  }

  async sendEmail(options: EmailOptions): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: `"Teach in Public" <${process.env.FROM_EMAIL}>`,
        to: options.to,
        subject: options.subject,
        text: options.text,
        html: options.html,
        attachments: options.attachments,
      })
    } catch (error) {
      console.error("Email sending failed:", error)
      throw new Error("Failed to send email")
    }
  }

  async sendWelcomeEmail(email: string, name: string): Promise<void> {
    const html = `
      <h1>Welcome to Teach in Public, ${name}!</h1>
      <p>Thank you for joining our community of developers who learn and teach in public.</p>
      <p>Get started by exploring courses, creating your first project, or sharing your knowledge.</p>
      <a href="${process.env.FRONTEND_URL}/dashboard">Go to Dashboard</a>
    `

    await this.sendEmail({
      to: email,
      subject: "Welcome to Teach in Public!",
      html,
    })
  }

  async sendCourseEnrollmentEmail(email: string, courseName: string): Promise<void> {
    const html = `
      <h1>Course Enrollment Confirmation</h1>
      <p>You have successfully enrolled in "${courseName}".</p>
      <p>Start learning now and track your progress in your dashboard.</p>
      <a href="${process.env.FRONTEND_URL}/courses">View Your Courses</a>
    `

    await this.sendEmail({
      to: email,
      subject: `Enrolled in ${courseName}`,
      html,
    })
  }

  async sendBadgeEarnedEmail(email: string, badgeName: string): Promise<void> {
    const html = `
      <h1>Congratulations! 🎉</h1>
      <p>You've earned the "${badgeName}" badge!</p>
      <p>Keep up the great work and continue your learning journey.</p>
      <a href="${process.env.FRONTEND_URL}/profile">View Your Badges</a>
    `

    await this.sendEmail({
      to: email,
      subject: `New Badge Earned: ${badgeName}`,
      html,
    })
  }

  async sendPasswordResetEmail(email: string, resetToken: string): Promise<void> {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`

    const html = `
      <h1>Password Reset Request</h1>
      <p>You requested a password reset. Click the link below to reset your password:</p>
      <a href="${resetUrl}">Reset Password</a>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request this, please ignore this email.</p>
    `

    await this.sendEmail({
      to: email,
      subject: "Password Reset Request",
      html,
    })
  }
}

export const emailService = new EmailService()
