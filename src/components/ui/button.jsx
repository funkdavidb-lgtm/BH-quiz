export function Button({ variant="default", className="", ...props }) {
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition";
  const styles =
    variant === "outline" ? "border border-gray-300 bg-white hover:bg-gray-50" :
    variant === "secondary" ? "bg-gray-100 hover:bg-gray-200" :
    "bg-blue-600 text-white hover:bg-blue-700";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
