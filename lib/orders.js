// Mock "backend" for the Order Support Dashboard.
// In a real system this would call an Orders API — kept as static data here
// so the live demo has no network dependency.

export const orders = [
  {
    id: "ORD-1001",
    customer: "Ananya Rao",
    status: "shipped",
    courier: "BlueDart",
    eta: "2026-07-06",
  },
  {
    id: "ORD-1002",
    customer: "Rohit Mehta",
    status: "delayed",
    courier: "Delhivery",
    eta: "2026-07-08",
    delayReason: "Courier hub congestion in transit city",
  },
  {
    id: "ORD-1003",
    customer: "Fatima Sheikh",
    status: "delayed",
    courier: "DTDC",
    eta: "2026-07-09",
    // Intentionally no delayReason — exercises the fallback case in the demo.
  },
  {
    id: "ORD-1004",
    customer: "Karan Malhotra",
    status: "cancelled",
    courier: "Ekart",
    eta: null,
  },
  {
    id: "ORD-1005",
    customer: "Priya Nair",
    status: "delivered",
    courier: "BlueDart",
    eta: "2026-07-01",
  },
];

export function getOrders() {
  return orders;
}
