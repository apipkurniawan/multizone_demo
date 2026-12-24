"use client";

export default function ReloadButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="mt-6 underline"
    >
      Coba lagi
    </button>
  );
}
