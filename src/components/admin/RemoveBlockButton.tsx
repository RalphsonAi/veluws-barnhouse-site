"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function RemoveBlockButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (!confirm("Remove this manual block?")) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/blocked-dates?id=${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data.error ?? "Failed to remove block");
        return;
      }
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted-bg disabled:opacity-50"
    >
      {loading ? "Removing…" : "Remove"}
    </button>
  );
}
