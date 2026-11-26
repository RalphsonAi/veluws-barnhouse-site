"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function ConfirmBookingButton({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}/confirm`, { method: "POST" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data.error ?? "Failed to confirm booking");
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
      className="rounded-full bg-ink px-3 py-1 text-xs text-white hover:bg-ink/90 disabled:opacity-50"
    >
      {loading ? "Confirming…" : "Confirm"}
    </button>
  );
}
