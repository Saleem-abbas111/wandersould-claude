import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-display text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The trail you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-pill btn-pill-hover">Return home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-display text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. Try again or head home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-pill btn-pill-hover">
            Try again
          </button>
          <a href="/" className="btn-outline-cream">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "WanderSoul — Let Your Mind Drift | Northern Pakistan Journeys" },
      {
        name: "description",
        content:
          "WanderSoul crafts private expeditions and group tours through Hunza, Skardu, Fairy Meadows and the greater Karakoram — journeys that linger long after the footsteps fade.",
      },
      { name: "author", content: "WanderSoul" },
      { property: "og:title", content: "WanderSoul — Let Your Mind Drift | Northern Pakistan Journeys" },
      {
        property: "og:description",
        content:
          "WanderSoul crafts private expeditions and group tours through Hunza, Skardu, Fairy Meadows and the greater Karakoram — journeys that linger long after the footsteps fade.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "WanderSoul — Let Your Mind Drift | Northern Pakistan Journeys" },
      { name: "twitter:description", content: "WanderSoul crafts private expeditions and group tours through Hunza, Skardu, Fairy Meadows and the greater Karakoram — journeys that linger long after the footsteps fade." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d76d0236-7466-435d-8cc4-f4065f2b0743/id-preview-f81b8859--d5265e1b-32a8-402b-9645-98f1a01dbe9f.lovable.app-1783491684154.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d76d0236-7466-435d-8cc4-f4065f2b0743/id-preview-f81b8859--d5265e1b-32a8-402b-9645-98f1a01dbe9f.lovable.app-1783491684154.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
