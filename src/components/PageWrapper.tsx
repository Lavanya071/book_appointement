// PageWrapper.tsx
import type { ReactNode } from "react";

interface PageWrapperProps {
  children: ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex justify-center items-start pt-16 px-4"
      style={{
        backgroundImage:
          "url('https://www.transparenttextures.com/patterns/diagmonds-light.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
      }}
    >
      <div className="max-w-6xl w-full bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-10">
        {children}
      </div>
    </div>
  );
};

export default PageWrapper;
