"use client";
import styles from "./ProgramsList.module.scss";
import Image from "next/image";
import ProgramImage from "../../../../../public/images/ProgramImage.png";

const programs = [
  {
    title: "Program Title",
    goal: "Run ½ Marathon",
    code: "#465433",
  },
  {
    title: "Weight Loss Challenge",
    goal: "Lose 10 Pounds",
    code: "#562781",
  },
  {
    title: "Strength Training",
    goal: "Gain Muscle Mass",
    code: "#783456",
  },
  {
    title: "Yoga Beginner Series",
    goal: "Improve Flexibility",
    code: "#882134",
  },
  {
    title: "Cycling Endurance",
    goal: "Bike 100 Miles",
    code: "#993812",
  },
  {
    title: "Program Title",
    goal: "Run ½ Marathon",
    code: "#465433",
  },
  {
    title: "Weight Loss Challenge",
    goal: "Lose 10 Pounds",
    code: "#562781",
  },
  {
    title: "Strength Training",
    goal: "Gain Muscle Mass",
    code: "#783456",
  },
  {
    title: "Yoga Beginner Series",
    goal: "Improve Flexibility",
    code: "#882134",
  },

];

const ProgramsList: React.FC = () => {
  return (
      <div className={styles.programList}>
        {programs.map((program, index) => (
          <div key={index} className={styles.programCard}>
            <div className={styles.programImageBox}>
              <Image
                className={styles.programImage}
                src={ProgramImage}
                alt="Program Image"
                width={300}
              />
            </div>
            <div className={styles.programContent}>
              <h3 className={styles.programTitle}>{program.title}</h3>
              <p className={styles.programInfo}>
                <span>Goal:</span>
                {program.goal}
              </p>
              <p className={styles.programInfo}>
                <span>Code:</span> {program.code}
              </p>
            </div>
            <button className={styles.programBtn}>Open program</button>
          </div>
        ))}
      </div>
  );
};

export default ProgramsList;
