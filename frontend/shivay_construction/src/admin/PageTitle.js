export default function PageTitle({ title, text, action }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-light sm:text-4xl">{title}</h1>
        {text && <p className="mt-2 max-w-xl text-sm text-ink-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}
