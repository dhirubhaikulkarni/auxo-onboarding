export default function DelayReasonTag({ reason }) {
  return (
    <span className="delay-reason-tag" data-testid="delay-reason-tag">
      {reason || "Reason pending"}
    </span>
  );
}
