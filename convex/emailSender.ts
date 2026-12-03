import { v } from "convex/values";
import { env, internalMutation } from "./_generated/server";
import { internal } from "./_generated/api";

const senderOptions = v.object({
  // Convex Auth exposes a Resend-shaped callback contract. SMTP settings are
  // read from the deployment environment instead of accepting credentials here.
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
    const mailer = env.MAIL_MAILER?.trim().toLowerCase();
    if (mailer && mailer !== "smtp") {
      throw new Error("MAIL_MAILER must be set to smtp for account verification.");
    }
    if (!env.MAIL_HOST?.trim()) {
      throw new Error("Set MAIL_HOST to your SMTP server in the Convex deployment environment.");
    }
    const port = Number(env.MAIL_PORT ?? 587);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error("MAIL_PORT must be a valid SMTP port number.");
    }
    const scheme = env.MAIL_SCHEME?.trim().toLowerCase();
    if (scheme && scheme !== "null" && scheme !== "smtp" && scheme !== "smtps") {
      throw new Error("MAIL_SCHEME must be null, smtp, or smtps.");
    }
    const encryption = env.MAIL_ENCRYPTION?.trim().toLowerCase();
    if (encryption && encryption !== "null" && encryption !== "tls" && encryption !== "ssl") {
      throw new Error("MAIL_ENCRYPTION must be null, tls, or ssl.");
    }
    if (!env.MAIL_FROM_ADDRESS?.trim() || !from) {
      throw new Error("Set MAIL_FROM_ADDRESS in the Convex deployment environment.");
    }
    if (Boolean(env.MAIL_USERNAME?.trim()) !== Boolean(env.MAIL_PASSWORD)) {
      throw new Error("Set both MAIL_USERNAME and MAIL_PASSWORD, or leave both empty.");
    }

    // Queue delivery outside the auth transaction, keeping SMTP credentials
    // private and leaving the signup transaction short.
    await ctx.scheduler.runAfter(0, internal.smtp.deliver, {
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
