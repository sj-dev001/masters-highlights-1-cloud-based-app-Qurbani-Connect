import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/marketplace(.*)",
  "/api/v1/animals(.*)",
  "/about",
  "/contact",
  "/api/webhooks(.*)",
]);

const isAdminRoute = createRouteMatcher(["/dashboard/admin(.*)"]);
const isFarmerRoute = createRouteMatcher(["/dashboard/farmer(.*)"]);
const isBuyerRoute = createRouteMatcher(["/dashboard/buyer(.*)"]);
const isTransporterRoute = createRouteMatcher(["/dashboard/transporter(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return;

  const { userId, sessionClaims } = await auth();

  if (!userId) {
    return Response.redirect(new URL("/sign-in", req.url));
  }

  const role = (sessionClaims?.metadata as { role?: string })?.role;

  if (isAdminRoute(req) && role !== "admin") {
    return Response.redirect(new URL("/", req.url));
  }

  if (isFarmerRoute(req) && role !== "farmer") {
    return Response.redirect(new URL("/", req.url));
  }

  if (isBuyerRoute(req) && role !== "buyer") {
    return Response.redirect(new URL("/", req.url));
  }

  if (isTransporterRoute(req) && role !== "transporter") {
    return Response.redirect(new URL("/", req.url));
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
