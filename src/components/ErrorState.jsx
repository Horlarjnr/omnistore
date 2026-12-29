import StatePanel from "./StatePanel.jsx";

export default function ErrorState({
  message = "We couldn't load the products. Please try again.",
  onRetry,
  children,
}) {
  return (
    <div role="alert">
      <StatePanel
        tone="red"
        icon={<img className="state__image" src="/assets/states/error.png" alt="" />}
        title="Something went wrong"
        message={message}
      >
        {onRetry && (
          <button type="button" className="btn btn--dark" onClick={onRetry}>
            Try Again
          </button>
        )}
        {children}
      </StatePanel>
    </div>
  );
}
