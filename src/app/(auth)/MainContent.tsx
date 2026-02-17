import React, { ReactNode } from "react";
import dynamic from "next/dynamic";

interface MainContentProps {
  children: ReactNode; 
}

const MainContent: React.FC<MainContentProps> = ({ children }) => {
  return <main>{children}</main>;
};

export default dynamic(() => Promise.resolve(MainContent), { ssr: true });
