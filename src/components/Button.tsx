// src/components/Button.tsx
import React from "react";

type Variant = "solid" | "outline";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

const styles = {
  solid:
    "bg-royalGold text-classicWhite hover:bg-royalBlue hover:text-classicWhite",
  outline:
    "border border-royalBlue text-royalBlue hover:bg-royalBlue hover:text-classicWhite",
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "solid",
  className = "",
  ...rest
}) => {
  return (
    <button
      {...rest}
      className={`font-filson font-semibold px-6 py-3 rounded-xl transition duration-200 ease-in-out shadow-sm focus:outline-none focus:ring-2 focus:ring-royalGold/40 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
