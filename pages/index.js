import { getOrders } from "../lib/orders";
import OrderList from "../components/OrderList";

export default function Home() {
  const orders = getOrders();

  return (
    <main className="container">
      <h1>Order Support Dashboard</h1>
      <p className="subtitle">
        Support agents: track order status at a glance.
      </p>
      <OrderList orders={orders} />
    </main>
  );
}
