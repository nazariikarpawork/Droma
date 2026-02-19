'use client'
import { BackNav } from "@/app/(components)";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

export default function ClientDetails() {
  const pathname = usePathname();
  
  const clientName = useMemo(() => {
    const pathSegments = pathname.split('/');
    if (pathSegments.length > 2) {
      const nameSegment = pathSegments[2];
      return nameSegment.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }
    return 'Client Details';
  }, [pathname]);
  return (
    <>
      <BackNav
        backText={"My Clients"}
        backPath={"/clients"}
        currentText={clientName}
      />
    </>
  );
}
