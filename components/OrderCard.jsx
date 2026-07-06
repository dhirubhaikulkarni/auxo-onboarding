import StatusBadge from "./StatusBadge";
import DelayReasonTag from "./DelayReasonTag";

// Order Support Story (Way of Working 2, Slide 17):
// "As a support agent, I want a delay reason tag on each delayed order
//  so I can explain the status and suggest the next best action."
//
// Right now a delayed order only shows the "delayed" badge — the agent
// still can't tell a customer WHY. That's the live-demo feature:
// see DEMO_CHEATSHEET.md in the repo root.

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
