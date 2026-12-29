// Shared layout for the loading, error and 404 screens.
export default function StatePanel({ icon, title, message, tone = "green", children }) {
  return (
    <section className={`state state--${tone}`}>
      {icon}
      <h1>{title}</h1>
      <p>{message}</p>
      {children && <div className="state__actions">{children}</div>}
      <svg className="state__wave" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90C200 10 380 30 600 90s460 90 840-30V160H0Z" opacity="0.5" />
        <path d="M0 130C260 60 480 90 720 125s480 30 720-35V160H0Z" />
      </svg>
    </section>
  );
}
