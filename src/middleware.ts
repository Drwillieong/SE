import { convexAuthNextjsProxy, nextjsProxyRedirect } from "@/lib/convexAuth";

export default convexAuthNextjsProxy(async (request, { isAuthenticated }) => {
  const path = request.nextUrl.pathname;
  const authenticated = await isAuthenticated();

  if (
    (path === "/app" ||
      path.startsWith("/app/") ||
      path === "/admin" ||
      path.startsWith("/admin/")) &&
    !authenticated
  ) {
    return nextjsProxyRedirect(request, "/login");
  }

  if ((path === "/login" || path === "/signup") && authenticated) {
    return nextjsProxyRedirect(request, "/app");
  }
});
export const config = {
  runtime: "experimental-edge",
  matcher: ["/((?!auth(?:/|$)|_next/static|_next/image|favicon.ico).*)"],
};
