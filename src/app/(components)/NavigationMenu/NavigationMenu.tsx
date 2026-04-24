"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navigation.module.scss";
import {
  HomeIcon,
  ClientIcon,
  ProgramIcon,
  AudioIcon,
} from "@/app/(svg)/AllSvg";

const navigationItems = [
  { href: "/", label: "Home", icon: <HomeIcon /> },
  { href: "/clients", label: "My Clients", icon: <ClientIcon /> },
  { href: "/program", label: "My Programs", icon: <ProgramIcon /> },
  { href: "/tracks", label: "Audio Tracks", icon: <AudioIcon /> },
  { href: "/collections", label: "Collections", icon: <AudioIcon /> },
  { href: "/built-in-audio", label: "Built-in Coaching", icon: <AudioIcon /> },
];

const NavigationMenu: React.FC<{ onNavigate?: () => void }> = ({
  onNavigate,
}) => {
  const router = usePathname();
  const isActive = (href: string) => {
    if (href === "/") {
      return router === href;
    }
    return router.startsWith(href) && router !== "/";
  };

  return (
    <ul className={styles.navigationBox}>
      {navigationItems.map(({ href, label, icon }, index) => (
        <li
          key={href}
          className={
            isActive(href) ? styles.activeItem : styles.navigationBox__itemBox
          }
          onClick={onNavigate}
        >
          <Link href={href}>
            <span className={styles.navigationBox__item}>
              <span style={{ width: "24px", height: "24px" }}>{icon}</span>
              <span className={styles.navigationBox__item__content}>
                {label}
              </span>
              <span className={styles.navigationBox__item__num} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavigationMenu;
