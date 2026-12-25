const isDev = process.env.NODE_ENV === "development";

// Hanya script dengan nonce (kode acak per permintaan) yang boleh jalan, jadi script sisipan (XSS) diblokir.
export function createCsp() {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = [
    // 'strict-dynamic': script tepercaya boleh memuat script lain. 'unsafe-eval' hanya untuk debugging React di dev.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    // Halaman tidak boleh ditampilkan di dalam iframe (mencegah clickjacking).
    "frame-ancestors 'none'",
  ].join("; ");

  return { nonce, csp };
}
