import React, { ReactNode } from "react";
import dynamic from "next/dynamic";

interface MainContentProps {
  children: ReactNode; // Використовуйте ReactNode для пропсу children
}

const MainContent: React.FC<MainContentProps> = ({ children }) => {
  return <main>{children}</main>;
};

export default dynamic(() => Promise.resolve(MainContent), { ssr: true });
