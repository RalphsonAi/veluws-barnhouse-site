"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function ManualBlockForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/blocked-dates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startDate: form.get("startDate"),
          endDate: form.get("endDate"),
          note: form.get("note"),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data.error ?? "Failed to add block");
        return;
      }
      e.currentTarget.reset();
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-4">
      <label className="flex flex-col text-sm">
        Start date
        <input type="date" name="startDate" required className="mt-1 rounded-md border border-border px-2 py-1" />
      </label>
      <label className="flex flex-col text-sm">
        End date (exclusive)
        <input type="date" name="endDate" required className="mt-1 rounded-md border border-border px-2 py-1" />
      </label>
      <label className="flex flex-1 min-w-[10rem] flex-col text-sm">
        Note
        <input type="text" name="note" placeholder="e.g. maintenance" className="mt-1 rounded-md border border-border px-2 py-1" />
      </label>
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-ink px-4 py-2 text-sm text-white disabled:opacity-50"
      >
        {loading ? "Adding…" : "Add manual block"}
      </button>
    </form>
  );
}
