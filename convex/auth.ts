import {components,internal} from "./_generated/api";
import {setupConvexAuth} from "@convex-dev/auth/server";
import {setupEmailPassword} from "@convex-dev/auth/methods/email-password/server";
import {setupGoogle} from "@convex-dev/auth/methods/google/server";
const auth=setupConvexAuth({component:components.auth});
export const {signOut,refreshSession,isAuthenticated}=auth;
const siteUrl=process.env.SITE_URL??"http://localhost:3000";
// Convex Auth currently exposes a Resend-shaped sender option. The function
// reference is adapted to SendGrid by convex/sendgrid.ts; the key is read only
// inside its action and is never included in function arguments.
const sendGridEmail = internal.sendgrid.sendEmail as unknown as typeof components.resend.lib.sendEmail;
export const {
  signUpWithEmailPassword,completeSignUpWithEmailPassword,signInWithEmailPassword,
  startPasswordRecovery,checkPasswordRecovery,completePasswordRecovery,changePassword,
}=setupEmailPassword(auth,{
  component:components.authEmail,passwordComponent:components.authPassword,
  emailSender:{kind:"resend",sendEmail:sendGridEmail,apiKey:"sendgrid-key-read-in-action",from:process.env.MAIL_FROM_ADDRESS??process.env.EMAIL_FROM??""},
  urls:{signUp:`${siteUrl}/verify-email`,changeEmail:`${siteUrl}/verify-email`,recovery:`${siteUrl}/reset-password`},
}).attachUserCallbacks({createUser:internal.users.createUser});
export const {startSignInWithGoogle,completeSignInWithGoogle}=setupGoogle(auth,{component:components.authGoogle,allowedRedirectOrigins:[siteUrl,"http://localhost:3000"]}).attachUserCallbacks({createUser:internal.users.createUser});
