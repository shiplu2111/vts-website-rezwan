interface SendEmailParams {
  subject: string;
  replyTo?: string;
  html: string;
}

/**
 * Sends a notification email via Resend REST API when RESEND_API_KEY is configured.
 * Fails gracefully without blocking Supabase persistence if email env vars are unset.
 */
export async function sendNotificationEmail({
  subject,
  replyTo,
  html,
}: SendEmailParams): Promise<{ sent: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_NOTIFY_EMAIL || "elevator.vts2026@gmail.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "VTS Website <onboarding@resend.dev>";

  if (!apiKey) {
    return { sent: false, error: "RESEND_API_KEY is not configured." };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        ...(replyTo ? { reply_to: replyTo } : {}),
        html,
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      return { sent: false, error: `Resend API error: ${text}` };
    }

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send email.",
    };
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
