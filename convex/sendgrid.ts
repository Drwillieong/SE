import { v } from "convex/values";
import { internalAction, internalMutation } from "./_generated/server";
import { internal } from "./_generated/api";

const senderOptions = v.object({
  // Convex Auth's current sender contract requires these Resend-shaped fields.
  // This adapter ignores them and reads the SendGrid key inside its action.
  apiKey: v.string(),
  testMode: v.boolean(),
  initialBackoffMs: v.number(),
  retryAttempts: v.number(),
});

export const sendEmail = internalMutation({
  args: {
    options: senderOptions,
    from: v.string(),
    to: v.array(v.string()),
    subject: v.string(),
    text: v.optional(v.string()),
    html: v.optional(v.string()),
    replyTo: v.optional(v.array(v.string())),
  },
  returns: v.null(),
  handler: async (ctx, { from, to, subject, text, html, replyTo }) => {
    if (!from) {
      throw new Error("Set MAIL_FROM_ADDRESS to a verified SendGrid sender in the Convex deployment environment.");
    }
    if (!process.env.SENDGRID_API_KEY && !process.env.MAIL_PASSWORD) {
      throw new Error("SendGrid is not configured. Set SENDGRID_API_KEY or MAIL_PASSWORD in the Convex deployment environment.");
    }

    // Convex mutations cannot make external network calls. Queue the mail
    // action so auth mutations stay transactional and the API key stays in env.
    await ctx.scheduler.runAfter(0, internal.sendgrid.deliver, {
      from,
      to,
      subject,
      text,
      html,
      replyTo,
      attempt: 1,
    });
    return null;
  },
});

export const deliver = internalAction({
  args: {
    from: v.string(),
    to: v.array(v.string()),
    subject: v.string(),
    text: v.optional(v.string()),
    html: v.optional(v.string()),
    replyTo: v.optional(v.array(v.string())),
    attempt: v.number(),
  },
  returns: v.null(),
  handler: async (ctx, { from, to, subject, text, html, replyTo, attempt }) => {
    const apiKey = process.env.SENDGRID_API_KEY ?? process.env.MAIL_PASSWORD;
    if (!apiKey) {
      throw new Error("SendGrid is not configured. Set SENDGRID_API_KEY or MAIL_PASSWORD in the Convex deployment environment.");
    }
    if (!text && !html) {
      throw new Error("SendGrid email requires a text or HTML body.");
    }

    const senderMatch = from.match(/^(.*?)\s*<([^<>]+)>\s*$/);
    const fromAddress = senderMatch ? senderMatch[2].trim() : from.trim();
    const fromName = senderMatch?.[1].trim().replace(/^['"]|['"]$/g, "");
    const content = [
      ...(text ? [{ type: "text/plain", value: text }] : []),
      ...(html ? [{ type: "text/html", value: html }] : []),
    ];

    let response: Response;
    try {
      response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [{ to: to.map((email) => ({ email })) }],
          from: { email: fromAddress, ...(fromName ? { name: fromName } : {}) },
          ...(replyTo?.[0] ? { reply_to: { email: replyTo[0] } } : {}),
          subject,
          content,
        }),
      });
    } catch (error) {
      if (attempt < 4) {
        await ctx.scheduler.runAfter(30_000 * attempt, internal.sendgrid.deliver, {
          from, to, subject, text, html, replyTo, attempt: attempt + 1,
        });
        return null;
      }
      throw error;
    }

    if (!response.ok) {
      const details = (await response.text()).slice(0, 500);
      if ((response.status === 429 || response.status >= 500) && attempt < 4) {
        await ctx.scheduler.runAfter(30_000 * attempt, internal.sendgrid.deliver, {
          from, to, subject, text, html, replyTo, attempt: attempt + 1,
        });
        return null;
      }
      throw new Error(`SendGrid rejected the email (${response.status}): ${details}`);
    }

    return null;
  },
});
