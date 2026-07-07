import StatusBadge from "./StatusBadge";

function DelayReasonTag({ reason }) {
  return (
    <span className="delay-reason-tag" data-testid="delay-reason-tag">
      {reason || "Reason pending"}
    </span>
  );
}

export default function OrderCard({ order }) {
  return (
    <div className="order-card">
      <div className="order-card-header">
        <span className="order-id">{order.id}</span>
        <StatusBadge status={order.status} />
        {order.status === "delayed" && (
          <DelayReasonTag reason={order.delayReason} />
        )}
      </div>
      <div className="order-card-body">
        <p className="customer">{order.customer}</p>
        <p className="courier">Courier: {order.courier}</p>
        {order.eta && <p className="eta">ETA: {order.eta}</p>}
      </div>
    </div>
  );
}
