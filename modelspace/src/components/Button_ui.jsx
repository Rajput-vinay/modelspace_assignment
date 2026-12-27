export function Button({ className = "", ...props }) {
  return (
    <button
      className={`rounded-lg bg-accent px-6 py-2.5 font-semibold hover:brightness-110 ${className}`}
      {...props}
    />
  );
}
