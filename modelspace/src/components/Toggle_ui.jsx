export function Toggle(props) {
  return (
    <input
      type="checkbox"
      className="relative h-6 w-11 shrink-0 appearance-none rounded-full bg-line after:absolute after:left-1 after:top-1 after:size-4 after:rounded-full after:bg-ink after:transition checked:bg-accent checked:after:translate-x-5"
      {...props}
    />
  );
}
