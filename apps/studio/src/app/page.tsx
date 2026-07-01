import type { HealthResponse } from "@/lib/health-types";

/**
 * Phase 1 — Health status page.
 * Shows application, database and storage availability.
 * No product features implemented yet.
 */
export default async function HomePage() {
  let health: HealthResponse | null = null;
  let error: string | null = null;

  try {
    // Use internal fetch to the health endpoint
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/health`, {
      cache: "no-store",
    });
    health = (await res.json()) as HealthResponse;
  } catch {
    error = "Không thể kết nối đến health endpoint.";
  }

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>AI Flipbook Video Studio</h1>
        <p style={styles.subtitle}>Trạng thái hệ thống</p>

        {error && (
          <div style={styles.errorCard}>
            <span style={styles.statusDot("#ff4757")} />
            {error}
          </div>
        )}

        {health && (
          <div style={styles.card}>
            <div style={styles.row}>
              <span style={styles.label}>Trạng thái chung</span>
              <StatusBadge status={health.status} />
            </div>
            <div style={styles.divider} />
            <div style={styles.row}>
              <span style={styles.label}>Cơ sở dữ liệu</span>
              <StatusBadge status={health.services.database} />
            </div>
            <div style={styles.row}>
              <span style={styles.label}>Lưu trữ</span>
              <StatusBadge status={health.services.storage} />
            </div>
            <div style={styles.divider} />
            <div style={styles.row}>
              <span style={styles.label}>Phiên bản</span>
              <span style={styles.value}>{health.version}</span>
            </div>
            <div style={styles.row}>
              <span style={styles.label}>Thời gian</span>
              <span style={styles.value}>{new Date(health.timestamp).toLocaleString("vi-VN")}</span>
            </div>
          </div>
        )}

        <p style={styles.footer}>Phase 1 — Foundation. Chưa có tính năng sản phẩm.</p>
      </div>
    </main>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colorMap: Record<string, string> = {
    ok: "#00d2a0",
    degraded: "#ffa62b",
    unavailable: "#ff4757",
  };
  const labelMap: Record<string, string> = {
    ok: "Hoạt động",
    degraded: "Giảm chất lượng",
    unavailable: "Không khả dụng",
  };

  const color = colorMap[status] ?? "#ff4757";
  const label = labelMap[status] ?? status;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        color,
        fontWeight: 600,
        fontSize: "0.9rem",
      }}
    >
      <span style={styles.statusDot(color)} />
      {label}
    </span>
  );
}

const styles = {
  main: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "2rem",
  } as React.CSSProperties,
  container: {
    maxWidth: "480px",
    width: "100%",
    textAlign: "center" as const,
  } as React.CSSProperties,
  title: {
    fontSize: "1.75rem",
    fontWeight: 700,
    marginBottom: "0.25rem",
    background: "linear-gradient(135deg, #6c5ce7, #a29bfe)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  } as React.CSSProperties,
  subtitle: {
    fontSize: "0.95rem",
    color: "#9898b0",
    marginBottom: "2rem",
  } as React.CSSProperties,
  card: {
    background: "#1a1a26",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "12px",
    padding: "1.25rem",
    textAlign: "left" as const,
  } as React.CSSProperties,
  errorCard: {
    background: "rgba(255,71,87,0.1)",
    border: "1px solid rgba(255,71,87,0.3)",
    borderRadius: "12px",
    padding: "1rem",
    color: "#ff4757",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  } as React.CSSProperties,
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.5rem 0",
  } as React.CSSProperties,
  label: {
    color: "#9898b0",
    fontSize: "0.9rem",
  } as React.CSSProperties,
  value: {
    color: "#e8e8f0",
    fontSize: "0.9rem",
    fontWeight: 500,
  } as React.CSSProperties,
  divider: {
    height: "1px",
    background: "rgba(255,255,255,0.06)",
    margin: "0.25rem 0",
  } as React.CSSProperties,
  footer: {
    marginTop: "2rem",
    fontSize: "0.8rem",
    color: "#6868809",
  } as React.CSSProperties,
  statusDot: (color: string): React.CSSProperties => ({
    display: "inline-block",
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: color,
    boxShadow: `0 0 6px ${color}40`,
  }),
};
