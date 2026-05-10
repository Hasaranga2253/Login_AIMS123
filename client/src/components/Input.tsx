import type { ChangeEvent } from "react";

interface InputProps {
  type: string;
  placeholder: string;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

function Input({ type, placeholder, value, onChange }: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="
        w-full
        px-4
        py-3
        rounded-xl
        bg-zinc-800
        border
        border-zinc-700
        text-white
        outline-none
        focus:border-cyan-400
        transition
      "
    />
  );
}

export default Input;