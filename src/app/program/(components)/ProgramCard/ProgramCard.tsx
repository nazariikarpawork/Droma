import Image from "next/image";
import styles from "./ProgramCard.module.scss";
import Link from "next/link";

interface Program {
  title: string;
  goal: string;
  code: string;
  imageUrl: string;
  _id: string;
}

const Shortened = (title: string, maxLength = 21) => {
  if (title.length > maxLength) {
    return title.substring(0, maxLength) + '...';
  }
  return title;
};

const ProgramCard: React.FC<{ program: Program }> = ({ program }) => (
  <div className={styles.programCard}>
    <div className={styles.programImageBox}>
      <Image
        className={styles.programImage}
        src={program.imageUrl}
        alt="Program Image"
        width={300}
        height={140}
      />
    </div>
    <div className={styles.programContent}>
    <h3 className={styles.programTitle}>{Shortened(program.title)}</h3>
      <p className={styles.programInfo}>
        <span>Goal:</span>{Shortened(program.goal)}
      </p>
      <p className={styles.programInfo}>
        <span>Code:</span> {program.code}
      </p>
    </div>
    <Link href={`/program/${program._id}`} className={styles.programBtn}>
      Open program
    </Link>
  </div>
);

export default ProgramCard;
