import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div
        className="
          w-full
          max-w-md
          bg-zinc-900
          p-8
          rounded-2xl
          shadow-2xl
          border
          border-zinc-800
        "
      >
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;