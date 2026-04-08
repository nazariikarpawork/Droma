import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./BackNav.module.scss";

interface BackNavProps {
  backText?: string;
  backPath: string;
  middleText?: string;
  middlePath?: string;
  secondMiddleText?: string;
  currentText: string;
  onMiddleClick?: () => void; 
}

const BackNav: React.FC<BackNavProps> = ({
  backText,
  backPath,
  middleText,
  middlePath,
  secondMiddleText,
  currentText,
  onMiddleClick,
}) => {
  const router = useRouter();

  const secondHandleMiddleClick = () => {
    if (onMiddleClick) {
      onMiddleClick();
    } else {
      router.back();
    }
  };

  return (
    <div className={styles.breadcrumb}>
      <Link href={backPath} className={styles.backLink}>
        {backText}
      </Link>
      <span className={styles.slash}> / </span>
      {middleText && (
        <>
          <Link  className={styles.backLink} href={middlePath ?? ""}>
            {middleText}
          </Link>

          <span className={styles.slash}> / </span>
        </>
      )}
      {secondMiddleText && (
        <>
          <a onClick={secondHandleMiddleClick} className={styles.backLink}>
            {secondMiddleText}
          </a>
          <span className={styles.slash}> / </span>
        </>
      )}

      <span className={styles.currentPage}>{currentText}</span>
    </div>
  );
};

export default BackNav;
