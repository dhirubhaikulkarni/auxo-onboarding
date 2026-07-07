import { render, screen } from "@testing-library/react";
import OrderCard from "../components/OrderCard";

const baseOrder = {
  id: "ORD-9001",
  customer: "Test Customer",
  status: "shipped",
  courier: "BlueDart",
  eta: "2026-08-01",
};

test("renders the order id and customer name", () => {
  render(<OrderCard order={baseOrder} />);
  expect(screen.getByText("ORD-9001")).toBeInTheDocument();
  expect(screen.getByText("Test Customer")).toBeInTheDocument();
});

test("renders the status badge with the order status", () => {
  render(<OrderCard order={baseOrder} />);
  expect(screen.getByTestId("status-badge")).toHaveTextContent("shipped");
});

test("renders courier and eta when present", () => {
  render(<OrderCard order={baseOrder} />);
  expect(screen.getByText(/BlueDart/)).toBeInTheDocument();
  expect(screen.getByText(/2026-08-01/)).toBeInTheDocument();
});

test("does not render an eta line when eta is missing", () => {
  const noEtaOrder = { ...baseOrder, id: "ORD-9002", eta: null };
  render(<OrderCard order={noEtaOrder} />);
  expect(screen.queryByText(/ETA:/)).not.toBeInTheDocument();
});

test("renders the delay reason when status is delayed", () => {
  const delayedOrder = { ...baseOrder, id: "ORD-9003", status: "delayed", delayReason: "Weather" };
  render(<OrderCard order={delayedOrder} />);
  expect(screen.getByTestId("delay-reason-tag")).toHaveTextContent("Weather");
});

test("falls back to 'Reason pending' when delayReason is missing", () => {
  const delayedOrder = { ...baseOrder, id: "ORD-9004", status: "delayed" };
  render(<OrderCard order={delayedOrder} />);
  expect(screen.getByTestId("delay-reason-tag")).toHaveTextContent("Reason pending");
});

test("does not render the delay reason tag when status is not delayed", () => {
  render(<OrderCard order={baseOrder} />);
  expect(screen.queryByTestId("delay-reason-tag")).not.toBeInTheDocument();
});
