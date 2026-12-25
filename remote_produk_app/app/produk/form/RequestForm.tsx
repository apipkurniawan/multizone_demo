"use client";

import { useActionState } from "react";
import { submitRequest } from "./actions";

const inputClass =
  "rounded border border-black/20 bg-transparent px-3 py-2 dark:border-white/25";

export default function RequestForm() {
  const [state, action, pending] = useActionState(submitRequest, undefined);

  return (
    <form action={action} className="mt-6 flex max-w-xs flex-col gap-4">
      <label className="flex flex-col gap-1">
        Nama produk
        <input name="nama" maxLength={100} required className={inputClass} />
      </label>
      <label className="flex flex-col gap-1">
        Jumlah
        <input
          name="jumlah"
          type="number"
          min={1}
          max={1000}
          required
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1">
        Keterangan (opsional)
        <textarea
          name="keterangan"
          rows={3}
          maxLength={500}
          className={inputClass}
        />
      </label>
      {state?.error && (
        <p role="alert" className="text-red-600 dark:text-red-400">
          {state.error}
        </p>
      )}
      {state?.success && <p role="status">{state.success}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-foreground px-3 py-2 text-background disabled:opacity-50"
      >
        {pending ? "Memproses..." : "Kirim"}
      </button>
    </form>
  );
}
