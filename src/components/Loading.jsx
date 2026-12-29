import StatePanel from "./StatePanel.jsx";

export default function Loading({
  title = "Loading products...",
  message = "Please wait while we fetch the latest products.",
}) {
  return (
    <div role="status">
      <StatePanel icon={<span className="spinner" aria-hidden="true" />} title={title} message={message} />
    </div>
  );
}
