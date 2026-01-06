import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const FROM_EMAIL = Deno.env.get("FROM_EMAIL") || "NovaSphere <noreply@novasphere.com>";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface WaitlistUser {
  id: string;
  name: string;
  email: string;
  role: "founder" | "investor";
}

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
      console.error(`Failed to send to ${to}:`, error);
      return false;
    }

    return true;
  } catch (error) {
    console.error(`Error sending to ${to}:`, error);
    return false;
  }
}

function generateLaunchEmail(user: WaitlistUser, launchUrl: string): string {
  const roleSpecificContent = user.role === "founder"
    ? "You can now create your profile, showcase your innovation, and connect with investors who are looking for the next big thing."
    : "You can now explore groundbreaking startups from talented founders across Africa and beyond. Discover your next investment opportunity.";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NovaSphere is Live!</title>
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
            <td style="background: linear-gradient(135deg, rgba(58, 124, 255, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 40px;">
              
              <h2 style="margin: 0 0 20px 0; font-size: 28px; color: #ffffff; text-align: center;">
                🎉 We're Live, ${user.name}!
              </h2>
              
              <p style="margin: 0 0 20px 0; font-size: 16px; line-height: 1.6; color: rgba(255, 255, 255, 0.7);">
                The wait is over! NovaSphere is officially launched, and as one of our early supporters, you get exclusive early access.
              </p>
              
              <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 1.6; color: rgba(255, 255, 255, 0.7);">
                ${roleSpecificContent}
              </p>
              
              <!-- CTA Button -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${launchUrl}" style="display: inline-block; padding: 16px 40px; background: linear-gradient(135deg, #3a7cff 0%, #8b5cf6 100%); color: #ffffff; text-decoration: none; font-weight: bold; font-size: 16px; border-radius: 50px;">
                      Get Started Now →
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="margin: 24px 0 0 0; font-size: 14px; line-height: 1.6; color: rgba(255, 255, 255, 0.5); text-align: center;">
                Thank you for believing in our mission to give innovation the access it deserves.
              </p>
              
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td align="center" style="padding-top: 30px;">
              <p style="margin: 0; font-size: 14px; color: rgba(255, 255, 255, 0.4);">
                © ${new Date().getFullYear()} NovaSphere. All rights reserved.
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

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  // Only allow POST requests
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 405,
    });
  }

  try {
    // Parse request body for launch URL
    const { launchUrl = "https://novasphere.com" } = await req.json();

    // Create Supabase client with service role key (to read all waitlist entries)
    const supabase = createClient(SUPABASE_URL!, SUPABASE_SERVICE_ROLE_KEY!);

    // Fetch all waitlist users
    const { data: users, error } = await supabase
      .from("waitlist")
      .select("id, name, email, role");

    if (error) {
      console.error("Failed to fetch waitlist:", error);
      return new Response(
        JSON.stringify({ error: "Failed to fetch waitlist users" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 500,
        }
      );
    }

    if (!users || users.length === 0) {
      return new Response(
        JSON.stringify({ message: "No users in waitlist", sent: 0 }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        }
      );
    }

    console.log(`Sending launch announcement to ${users.length} users...`);

    // Send emails with rate limiting (to avoid hitting Resend limits)
    let successCount = 0;
    let failCount = 0;

    for (const user of users) {
      const success = await sendEmail(
        user.email,
        "🚀 NovaSphere is Live! Your Early Access Awaits",
        generateLaunchEmail(user as WaitlistUser, launchUrl)
      );

      if (success) {
        successCount++;
      } else {
        failCount++;
      }

      // Rate limit: wait 100ms between emails to avoid hitting API limits
      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    console.log(`Launch announcement complete: ${successCount} sent, ${failCount} failed`);

    return new Response(
      JSON.stringify({
        success: true,
        total: users.length,
        sent: successCount,
        failed: failCount,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error sending launch announcement:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
