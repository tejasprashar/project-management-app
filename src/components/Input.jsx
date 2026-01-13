import { forwardRef } from "react";

const Input = forwardRef(function Input({ label, textarea, ...props }, ref) {
  const classes =
    "w-full p-2 border border-[rgb(219,226,239)] rounded-md bg-[rgb(249,247,247)] text-[rgb(17,45,78)] focus:outline-none focus:ring-2 focus:ring-[rgb(63,114,175)] transition-colors";

  const config = {
    ctrl: textarea ? "textarea" : "input",
  };

  return (
    <p className="flex flex-col gap-1 my-4">
      <label className="text-sm font-semibold uppercase text-[rgb(112,139,168)]">
        {label}
      </label>
      <config.ctrl ref={ref} className={classes} {...props} />
    </p>
  );
});

export default Input;
