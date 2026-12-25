"use client";

import { useActionState } from "react";
import { loginRequester } from "./actions";

const inputClass =
  "rounded border border-black/20 bg-transparent px-3 py-2 dark:border-white/25";

export default function LoginRequesterForm() {
  const [state, action, pending] = useActionState(loginRequester, undefined);

  return (
    <form action={action} className="mt-6 flex max-w-xs flex-col gap-4">
      <label className="flex flex-col gap-1">
        Username
        <input
          name="username"
          autoComplete="username"
          required
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </label>
      {state?.error && (
        <p role="alert" className="text-red-600 dark:text-red-400">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-foreground px-3 py-2 text-background disabled:opacity-50"
      >
        {pending ? "Memproses..." : "Login"}
      </button>
    </form>
  );
}
