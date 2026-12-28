import { forwardRef, type SelectHTMLAttributes } from "react";

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: string[];
};

const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, options, ...props }, ref) => (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-neutral-500">{label}</label>
      <select
        {...props}
        ref={ref}
        className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-black"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  ),
);

SelectField.displayName = "SelectField";

export default SelectField;
