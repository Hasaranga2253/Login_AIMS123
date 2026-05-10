interface InputProps {
  type: string;
  placeholder: string;
}

function Input({ type, placeholder }: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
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