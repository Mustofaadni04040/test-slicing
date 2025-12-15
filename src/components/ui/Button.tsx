import type React from "react";

interface ButtonProps {
  children: React.ReactNode;
  classname?: string;
  onClick?: () => void;
  onChange?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  loading?: boolean;
}

const Button = ({
  children,
  classname,
  onClick,
  disabled,
  onChange,
  type,
  loading,
}: ButtonProps) => {
  return (
    <button
      className={classname}
      onClick={onClick}
      disabled={disabled || loading}
      type={type}
      onChange={onChange}
    >
      {children}
    </button>
  );
};

export default Button;
