import Link from "next/link";
import styles from "./NavigationMenu.module.scss"

const NavigationMenu: React.FC = () => {
  return (
    <>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/clients">My Clients</Link>
        </li>
        <li>
          <Link href="/program">My Program</Link>
        </li>
        <li>
          <Link href="/tracks">Audio Tracks</Link>
        </li>
      </ul>
      <br/>
    </>
  );
}

export default NavigationMenu;
