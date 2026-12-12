"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { createAuthedApi } from "@/lib/api";

export function DemoControls() {
  const { user } = useUser();
  const { getToken } = useAuth();
  const cache = useQueryClient();
  const [busy, setBusy] = useState(false);

  async function erase(account: boolean) {
    if (!user || !window.confirm(account
      ? "Delete this Clerk account permanently and clear all prediction history?"
      : "Delete all predictions for this account?")) return;
    setBusy(true);
    let cleared = false;
    try {
      const token = await getToken();
      if (!token) throw new Error();
      await createAuthedApi(token).delete("/api/v1/history");
      cache.clear();
      for (const key of ["pdf_prefill", "uploaded_report_id", "latest_prediction"]) {
        sessionStorage.removeItem(key);
      }
      cleared = true;
      if (account) {
        await user.delete();
        window.location.replace("/");
      } else toast.success("History cleared");
    } catch {
      toast.error(cleared ? "History cleared. Account deletion failed. Try Clerk security settings." : "Could not clear history. Please retry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="space-y-3">
      <p>Prediction history is encrypted and saved to your account until you delete it.</p>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" disabled={!user || busy} onClick={() => erase(false)}>Clear all history</Button>
        <Button variant="destructive" disabled={!user || busy} onClick={() => erase(true)}>Delete account</Button>
      </div>
    </section>
  );
}
