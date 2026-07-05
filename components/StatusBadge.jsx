const STATUS_COLORS = {
  shipped: "#1C7293",
  delayed: "#B85042",
  cancelled: "#6D2E46",
  delivered: "#2C5F2D",
};

export default function StatusBadge({ status }) {
  const background = STATUS_COLORS[status] || "#555555";

  return (
    <span
      className="status-badge"
      style={{ backgroundColor: background }}
      data-testid="status-badge"
    >
      {status}
    </span>
  );
}
