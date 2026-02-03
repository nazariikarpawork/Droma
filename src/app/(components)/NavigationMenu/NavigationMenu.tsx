"use client"

import Link from "next/link";
import { usePathname, useRouter } from 'next/navigation';
import styles from "./Navigation.module.scss";
import Image from "next/image";
import Home from "../../../../public/images/navigationMenuIcons/home.svg";
import Clients from "../../../../public/images/navigationMenuIcons/myClients.svg";
import Program from "../../../../public/images/navigationMenuIcons/myProgram.svg";
import Audio from "../../../../public/images/navigationMenuIcons/audioTracks.svg";

const navigationItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/clients", label: "My Clients", icon: Clients },
  { href: "/program", label: "My Program", icon: Program },
  { href: "/tracks", label: "Audio Tracks", icon: Audio },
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
            <Image
              src={icon}
              alt={`${label} Icon`}
              width={24}
              height={24}
              className={styles.icon}
            />
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavigationMenu;
