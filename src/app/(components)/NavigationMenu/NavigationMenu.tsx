"use client"
import Link from "next/link";
import { usePathname } from 'next/navigation';
import styles from "./Navigation.module.scss";
import { HomeIcon, ClientIcon, ProgramIcon, AudioIcon } from "@/app/(svg)/AllSvg";

const navigationItems = [
  { href: "/", label: "Home", icon: <HomeIcon  /> },
  { href: "/clients", label: "My Clients", icon: <ClientIcon /> },
  { href: "/program", label: "My Programs", icon: <ProgramIcon  /> },
  { href: "/tracks", label: "Audio Tracks", icon: <AudioIcon /> },
];


const NavigationMenu: React.FC = () => {
  const router = usePathname();
  const isActive = (href: string) => {
    return router === href;
  };
  
  return (
    <ul className={styles.navigationBox}>
      {navigationItems.map(({ href, label, icon }) => (
        <li key={href} className={isActive(href) ? styles.activeItem : styles.navigationBox__itemBox}>
          <Link href={href} className={styles.navigationBox__item}>
            {icon} 
            <p className={styles.navigationBox__item__content}>{label}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavigationMenu;
