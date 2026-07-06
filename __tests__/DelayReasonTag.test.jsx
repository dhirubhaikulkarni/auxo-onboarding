import { render, screen } from "@testing-library/react";
import DelayReasonTag from "../components/DelayReasonTag";

test("renders the delay reason when provided", () => {
  render(<DelayReasonTag reason="Weather delay" />);
  expect(screen.getByTestId("delay-reason-tag")).toHaveTextContent(
    "Weather delay"
  );
});

test("falls back to 'Reason pending' when reason is missing", () => {
  render(<DelayReasonTag />);
  expect(screen.getByTestId("delay-reason-tag")).toHaveTextContent(
    "Reason pending"
  );
});
