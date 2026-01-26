// Test script để kiểm tra chức năng gửi email
import { sendEmail } from "integrations/mail.js"

async function testEmail() {
  // console.log("🧪 Testing email functionality...")

  try {
    // const result =
    await sendEmail({
      to: "test@example.com",
      subject: "Test Email from AGV LMS",
      html: "<h1>Hello World!</h1><p>This is a test email from AGV LMS system.</p>",
      text: "Hello World! This is a test email from AGV LMS system.",
    })

    // console.log("✅ Email sent successfully!")
    // console.log("📧 Message ID:", result?.messageId)
    // console.log("📨 Response:", result?.response)
  } catch (error) {
    console.error("❌ Failed to send email:", error)
    console.error("Error details:", error.message)
    if (error.code) {
      console.error("Error code:", error.code)
    }
  }
}

testEmail()
