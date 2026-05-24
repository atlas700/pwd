"use client";

import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function GoogleAuthControls() {
  const { data: session, isPending } = authClient.useSession();

  const label = useMemo(() => {
    if (isPending) return "Checking session...";
    if (session?.user?.email) return `Signed in as ${session.user.email}`;
    return "Not signed in";
  }, [isPending, session?.user?.email]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <Button
        size="lg"
        onClick={async () => {
          await authClient.signIn.social({
            provider: "google",
            callbackURL: "/",
          });
        }}
      >
        Continue with Google
      </Button>
      <Button
        variant="outline"
        size="lg"
        onClick={async () => {
          await authClient.signOut();
        }}
      >
        Sign out
      </Button>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
