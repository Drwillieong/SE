"use node";

import nodemailer from "nodemailer";
import { v } from "convex/values";
import { env, internalAction } from "./_generated/server";
import { internal } from "./_generated/api";

const emailArgs = {
  from: v.string(),
  to: v.array(v.string()),
  subject: v.string(),
  text: v.optional(v.string()),
  html: v.optional(v.string()),
  replyTo: v.optional(v.array(v.string())),
  attempt: v.number(),
};

export const deliver = internalAction({
  args: emailArgs,
  returns: v.null(),
  handler: async (ctx, { from, to, subject, text, html, replyTo, attempt }) => {
    if (!text && !html) {
      throw new Error("SMTP email requires a text or HTML body.");
    }

    const host = env.MAIL_HOST?.trim();
    const port = Number(env.MAIL_PORT ?? 587);
    const username = env.MAIL_USERNAME?.trim();
    const password = env.MAIL_PASSWORD;
    const scheme = env.MAIL_SCHEME?.trim().toLowerCase();
    const encryption = env.MAIL_ENCRYPTION?.trim().toLowerCase();

    if (!host) throw new Error("Set MAIL_HOST in the Convex deployment environment.");
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error("MAIL_PORT must be a valid SMTP port number.");
    }
    if (scheme && scheme !== "null" && scheme !== "smtp" && scheme !== "smtps") {
      throw new Error("MAIL_SCHEME must be null, smtp, or smtps.");
    }
    if (encryption && encryption !== "null" && encryption !== "tls" && encryption !== "ssl") {
      throw new Error("MAIL_ENCRYPTION must be null, tls, or ssl.");
    }

    const secure = scheme === "smtps" || encryption === "ssl" || port === 465;
    const requireTLS = encryption === "tls" && !secure;
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      requireTLS,
      ...(username && password ? { auth: { user: username, pass: password } } : {}),
    });

    try {
      await transporter.sendMail({
        from,
        to,
        subject,
        text,
        html,
        ...(replyTo?.length ? { replyTo: replyTo.join(", ") } : {}),
      });
    } catch (error) {
      const smtpError = error as Error & { code?: string; responseCode?: number };
      const retryable =
        ["ECONNECTION", "ESOCKET", "ETIMEDOUT", "ECONNRESET", "EAI_AGAIN"].includes(smtpError.code ?? "") ||
        (smtpError.responseCode !== undefined && smtpError.responseCode >= 400 && smtpError.responseCode < 500);

      if (retryable && attempt < 4) {
        await ctx.scheduler.runAfter(30_000 * attempt, internal.smtp.deliver, {
          from,
          to,
          subject,
          text,
          html,
          replyTo,
          attempt: attempt + 1,
        });
        return null;
      }
      throw error;
    } finally {
      transporter.close();
    }

    return null;
  },
});
