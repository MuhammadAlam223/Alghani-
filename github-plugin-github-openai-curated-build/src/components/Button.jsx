import { Link } from "react-router-dom";

const base =
  "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition";
const variants = {
  primary: "bg-accent text-white shadow-soft hover:bg-blue-600",
  secondary: "bg-white text-navy ring-1 ring-steel hover:bg-accent-soft",
  dark: "bg-navy text-white hover:bg-navy-2",
  ghost: "text-navy hover:bg-accent-soft",
};

export function Button({ children, to, variant = "primary", className = "", ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
