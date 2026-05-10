interface ButtonProps {
  title: string;
}

function Button({ title }: ButtonProps) {
  return (
    <button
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