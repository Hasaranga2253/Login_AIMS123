import type { MouseEventHandler } from "react";

interface ButtonProps {
  title: string;
  loading?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
}

function Button({ title, loading = false, onClick, type = "submit" }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className="
        w-full
        py-3
        rounded-xl
        bg-cyan-500
        hover:bg-cyan-400
        transition
        font-semibold
        text-black
      "
    >
      {title}
    </button>
  );
}

export default Button;