import {components,internal} from "./_generated/api";
import {setupConvexAuth} from "@convex-dev/auth/server";
import {setupEmailPassword} from "@convex-dev/auth/methods/email-password/server";
import {setupGoogle} from "@convex-dev/auth/methods/google/server";
import {env} from "./_generated/server";
const auth=setupConvexAuth({component:components.auth});
export const {signOut,refreshSession,isAuthenticated}=auth;
const siteUrl=process.env.SITE_URL??env.SITE_URL??"http://localhost:3000";
// Convex Auth expects a Resend-shaped sender callback. This callback queues an
// SMTP action; credentials are read only inside the Convex deployment.
const smtpEmail = internal.emailSender.sendEmail as unknown as typeof components.resend.lib.sendEmail;
const fromAddress = env.MAIL_FROM_ADDRESS?.trim() ?? "";
const fromName = env.MAIL_FROM_NAME?.trim();
const from = fromAddress && fromName ? `${fromName} <${fromAddress}>` : fromAddress;
export const {
  signUpWithEmailPassword,completeSignUpWithEmailPassword,signInWithEmailPassword,
  startPasswordRecovery,checkPasswordRecovery,completePasswordRecovery,changePassword,
}=setupEmailPassword(auth,{
  component:components.authEmail,passwordComponent:components.authPassword,
  emailSender:{kind:"resend",sendEmail:smtpEmail,apiKey:"smtp-configured-in-convex",from},
  urls:{signUp:`${siteUrl}/verify-email`,changeEmail:`${siteUrl}/verify-email`,recovery:`${siteUrl}/reset-password`},
}).attachUserCallbacks({createUser:internal.users.createUser});
export const {startSignInWithGoogle,completeSignInWithGoogle}=setupGoogle(auth,{component:components.authGoogle,allowedRedirectOrigins:[siteUrl,"http://localhost:3000","http://localhost:3001","http://127.0.0.1:3000"]}).attachUserCallbacks({createUser:internal.users.createUser});
