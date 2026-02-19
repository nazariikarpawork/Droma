import Link from "next/link";
import styles from "./BackNav.module.scss";

interface BackNavProps {
  backText: string;
  backPath: string;
  currentText: string;
}

const BackNav: React.FC<BackNavProps> = ({
  backText,
  backPath,
  currentText,
}) => {
  return (
    <div className={styles.breadcrumb}>
      <Link href={backPath} className={styles.backLink}>
        {backText}
      </Link>
      <span className={styles.slash}> / </span>
      <span className={styles.currentPage}>{currentText}</span>
    </div>
  );
};

export default BackNav;
