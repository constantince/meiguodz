"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="zh-CN">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f5f5f5", color: "#333" }}>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1.5rem" }}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.5rem" }}>应用出错</h2>
          <p style={{ fontSize: "0.875rem", color: "#666", marginBottom: "1rem", textAlign: "center", maxWidth: "28rem" }}>
            {error.message}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ padding: "0.5rem 1rem", borderRadius: "0.375rem", background: "#5bb254", color: "#fff", fontSize: "0.875rem", fontWeight: 500, border: "none", cursor: "pointer" }}
          >
            重试
          </button>
        </div>
      </body>
    </html>
  );
}
