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

// NOTE FOR PRESENTER: there is intentionally no test here for a delay reason
// tag — that test gets written live, during the demo, right after the
// DelayReasonTag feature is implemented. See DEMO_CHEATSHEET.md, Act 5.
