export type CustomButtonProps = {
  variant?: "contained" | "outlined";
  size?: "small" | "medium" | "large";
  color?: "primary" | "secondary" | "danger";
  children: React.ReactNode;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function CustomButton({
  variant = "contained",
  size = "medium",
  color = "primary",
  children,
  className,
  ...props
}: CustomButtonProps) {
  const baseStyles =
    "font-medium tracking-wide text-white capitalize transition-colors duration-300 transform rounded-lg focus:outline-none focus:ring focus:ring-opacity-80";

  const variantStyles = {
    contained: "focus:ring-opacity-80",
    outlined: "border-2",
  };

  const colorStyles = {
    primary:
      "bg-blue-600 hover:bg-blue-500 focus:ring-blue-300 text-white outlined:border-blue-600 outlined:text-blue-600 hover:bg-blue-500 hover:text-white",
    secondary:
      "bg-gray-600 hover:bg-gray-500 focus:ring-gray-300 text-white outlined:border-gray-600 outlined:text-gray-600 hover:bg-gray-500 hover:text-white",
    danger:
      "bg-red-600 hover:bg-red-500 focus:ring-red-300 text-white outlined:border-red-600 outlined:text-red-600 hover:bg-red-500 hover:text-white",
  };

  const sizeStyles = {
    small: "px-4 py-1 text-sm",
    medium: "px-6 py-2 text-base",
    large: "px-8 py-3 text-lg",
  };

  const buttonClassName = `${baseStyles} ${variantStyles[variant]} ${
    colorStyles[color]
  } ${sizeStyles[size]} ${className || ""}`;

  return (
    <button className={buttonClassName} {...props}>
      {children}
    </button>
  );
}
