import {defineApp} from "convex/server";
import {v} from "convex/values";
import auth from "@convex-dev/auth/convex.config";
import authEmail from "@convex-dev/auth/components/email/convex.config";
import authPassword from "@convex-dev/auth/components/password/convex.config";
import resend from "@convex-dev/resend/convex.config";
import authGoogle from "@convex-dev/auth/components/google/convex.config";
const app=defineApp({env:{
  AUTH_GOOGLE_CLIENT_ID:v.string(),
  AUTH_GOOGLE_CLIENT_SECRET:v.string(),
  AUTH_GOOGLE_ID:v.optional(v.string()),
  AUTH_GOOGLE_SECRET:v.optional(v.string()),
  SITE_URL:v.optional(v.string()),
  MAIL_MAILER:v.optional(v.string()),
  MAIL_SCHEME:v.optional(v.string()),
  MAIL_HOST:v.optional(v.string()),
  MAIL_PORT:v.optional(v.string()),
  MAIL_USERNAME:v.optional(v.string()),
  MAIL_PASSWORD:v.optional(v.string()),
  MAIL_FROM_ADDRESS:v.optional(v.string()),
  MAIL_FROM_NAME:v.optional(v.string()),
  MAIL_ENCRYPTION:v.optional(v.string()),
}});
app.use(auth,{name:"auth"});
app.use(authEmail,{name:"authEmail"});
app.use(authPassword,{name:"authPassword"});
app.use(resend,{name:"resend"});
app.use(authGoogle,{name:"authGoogle",httpPrefix:"/oauth/google",env:{CLIENT_ID:app.env.AUTH_GOOGLE_CLIENT_ID??app.env.AUTH_GOOGLE_ID!,CLIENT_SECRET:app.env.AUTH_GOOGLE_CLIENT_SECRET??app.env.AUTH_GOOGLE_SECRET!}});
export default app;
