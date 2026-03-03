// import Link from "next/link";
// import styles from "./BackNav.module.scss";

// interface BackNavProps {
//   backText: string;
//   backPath: string;
//   currentText: string;
// }

// const BackNav: React.FC<BackNavProps> = ({
//   backText,
//   backPath,
//   currentText,
// }) => {
//   return (
//     <div className={styles.breadcrumb}>
//       <Link href={backPath} className={styles.backLink}>
//         {backText}
//       </Link>
//       <span className={styles.slash}> / </span>
//       <span className={styles.currentPage}>{currentText}</span>
//     </div>
//   );
// };

// export default BackNav;

import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./BackNav.module.scss";

interface BackNavProps {
  backText: string;
  backPath: string;
  middleText?: string;
  currentText: string;
  onMiddleClick?: () => void; // Новий проп для обробки кліку
}

const BackNav: React.FC<BackNavProps> = ({
  backText,
  backPath,
  middleText,
  middleText2,
  currentText,
  onMiddleClick,
}) => {
  const router = useRouter();

  const handleMiddleClick = () => {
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
          <a onClick={handleMiddleClick} className={styles.backLink}>
            {middleText}
          </a>

          <span className={styles.slash}> / </span>
        </>
      )}
       {middleText2 && (
        <>
          <a onClick={() => handleMiddleClick} className={styles.backLink}>
            {middleText2}
          </a>
          <span className={styles.slash}> / </span>
        </>
      )}
      <span className={styles.currentPage}>{currentText}</span>
    </div>
  );
};

export default BackNav;
