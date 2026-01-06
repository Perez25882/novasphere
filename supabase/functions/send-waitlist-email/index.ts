import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const ADMIN_EMAIL = Deno.env.get("ADMIN_EMAIL") || "admin@novasphere.com";
const FROM_EMAIL = Deno.env.get("FROM_EMAIL") || "NovaSphere <noreply@novasphere.com>";

interface WaitlistRecord {
  id: string;
  name: string;
  email: string;
  role: "founder" | "investor";
  message?: string;
  created_at: string;
}

interface WebhookPayload {
  type: "INSERT";
  table: string;
  record: WaitlistRecord;
  schema: string;
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function sendEmail(to: string, subject: string, html: string): Promise<boolean> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [to],
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error("Resend API error:", error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Failed to send email:", error);
    return false;
  }
}

function generateWelcomeEmail(record: WaitlistRecord): string {
  const roleText = record.role === "founder" ? "a Founder" : "an Investor";
  
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to NovaSphere</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0a0a0a;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; width: 100%;">
          
          <!-- Header -->
          <tr>
            <td align="center" style="padding-bottom: 30px;">
              <h1 style="margin: 0; font-size: 32px; font-weight: bold; color: #ffffff;">
                Nova<span style="color: #3a7cff;">Sphere</span>
              </h1>
            </td>
          </tr>
          
          <!-- Main Content -->
          <tr>
            <td style="background: linear-gradient(135deg, rgba(58, 124, 255, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 40px;">
              
              <h2 style="margin: 0 0 20px 0; font-size: 24px; color: #ffffff;">
                Welcome to the Waitlist, ${record.name}! 🚀
              </h2>
              
              <p style="margin: 0 0 20px 0; font-size: 16px; line-height: 1.6; color: rgba(255, 255, 255, 0.7);">
                Thank you for joining NovaSphere as ${roleText}. You're now part of an exclusive community of innovators who believe that <strong style="color: #ffffff;">innovation deserves access</strong>.
              </p>
              
              <p style="margin: 0 0 20px 0; font-size: 16px; line-height: 1.6; color: rgba(255, 255, 255, 0.7);">
                We're building a platform that connects brilliant founders with investors who can help them grow. No gatekeeping. No bias. Just merit-based opportunity.
              </p>
              
              <div style="background-color: rgba(58, 124, 255, 0.1); border-left: 4px solid #3a7cff; padding: 16px 20px; margin: 24px 0; border-radius: 0 8px 8px 0;">
                <p style="margin: 0; font-size: 14px; color: rgba(255, 255, 255, 0.8);">
                  <strong style="color: #3a7cff;">What happens next?</strong><br>
                  We'll notify you as soon as NovaSphere launches. You'll be among the first to experience the platform.
                </p>
              </div>
              
              <p style="margin: 0; font-size: 16px; line-height: 1.6; color: rgba(255, 255, 255, 0.7);">
                In the meantime, stay tuned for updates. We're working hard to build something special.
              </p>
              
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td align="center" style="padding-top: 30px;">
              <p style="margin: 0; font-size: 14px; color: rgba(255, 255, 255, 0.4);">
                © ${new Date().getFullYear()} NovaSphere. All rights reserved.
              </p>
              <p style="margin: 10px 0 0 0; font-size: 12px; color: rgba(255, 255, 255, 0.3);">
                You received this email because you signed up for the NovaSphere waitlist.
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

function generateAdminNotificationEmail(record: WaitlistRecord): string {
  const messageSection = record.message
    ? `<p style="margin: 0 0 10px 0; color: rgba(255, 255, 255, 0.7);"><strong>Message:</strong><br>${record.message}</p>`
    : "";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Waitlist Signup</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0a0a0a;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; width: 100%;">
          
          <tr>
            <td style="background-color: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 30px;">
              
              <h2 style="margin: 0 0 20px 0; font-size: 20px; color: #3a7cff;">
                🎉 New Waitlist Signup!
              </h2>
              
              <div style="background-color: rgba(0, 0, 0, 0.3); padding: 20px; border-radius: 8px;">
                <p style="margin: 0 0 10px 0; color: rgba(255, 255, 255, 0.7);">
                  <strong style="color: #ffffff;">Name:</strong> ${record.name}
                </p>
                <p style="margin: 0 0 10px 0; color: rgba(255, 255, 255, 0.7);">
                  <strong style="color: #ffffff;">Email:</strong> ${record.email}
                </p>
                <p style="margin: 0 0 10px 0; color: rgba(255, 255, 255, 0.7);">
                  <strong style="color: #ffffff;">Role:</strong> 
                  <span style="display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 12px; background-color: ${record.role === "founder" ? "#3a7cff" : "#8b5cf6"}; color: white;">
                    ${record.role.charAt(0).toUpperCase() + record.role.slice(1)}
                  </span>
                </p>
                ${messageSection}
                <p style="margin: 0; color: rgba(255, 255, 255, 0.5); font-size: 12px;">
                  <strong>Signed up:</strong> ${new Date(record.created_at).toLocaleString()}
                </p>
              </div>
              
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const payload: WebhookPayload = await req.json();

    // Only process INSERT events on the waitlist table
    if (payload.type !== "INSERT" || payload.table !== "waitlist") {
      return new Response(JSON.stringify({ message: "Ignored" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    const record = payload.record;
    console.log(`Processing waitlist signup for: ${record.email}`);

    // Send welcome email to user
    const welcomeEmailSent = await sendEmail(
      record.email,
      "Welcome to NovaSphere! 🚀",
      generateWelcomeEmail(record)
    );

    // Send notification to admin
    const adminEmailSent = await sendEmail(
      ADMIN_EMAIL,
      `New Waitlist Signup: ${record.name} (${record.role})`,
      generateAdminNotificationEmail(record)
    );

    return new Response(
      JSON.stringify({
        success: true,
        welcomeEmailSent,
        adminEmailSent,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error processing webhook:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
