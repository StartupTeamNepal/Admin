import { forwardRef, type InputHTMLAttributes } from "react";

type ToggleProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, ...props }, ref) => (
    <label className="flex items-center justify-between gap-3 py-2.5">
      <span className="text-sm text-neutral-700">{label}</span>
      <input {...props} ref={ref} type="checkbox" className="peer sr-only" />
      <span className="relative h-6 w-11 shrink-0 cursor-pointer rounded-full bg-neutral-200 transition peer-checked:bg-black after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:after:translate-x-5" />
    </label>
  ),
);

Toggle.displayName = "Toggle";

export default Toggle;
