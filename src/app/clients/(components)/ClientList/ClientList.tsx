"use client";
import styles from "./ClientList.module.scss";
import Image from "next/image";
import Photo from "../../../../../public/images/Photo.png";
import Link from "next/link";

const clients = [
  {
    id: 1,
    name: "Braylon Ewing",
    age: 24,
    yearsOfTraining: "1,3",
    completedWorkouts: 1264,
  },
  {
    id: 2,
    name: "Arielle Murphy",
    age: 28,
    yearsOfTraining: "2,1",
    completedWorkouts: 1500,
  },
  {
    id: 3,
    name: "Easton James",
    age: 30,
    yearsOfTraining: "3,5",
    completedWorkouts: 2000,
  },
  {
    id: 4,
    name: "Keira Hail",
    age: 22,
    yearsOfTraining: "1",
    completedWorkouts: 1120,
  },
];

const ClientsList: React.FC = () => {
  const formatClientNameForUrl = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, "-");
  };

  return (
    <div className={styles.clientList}>
      {clients.map((client, index) => (
        <div key={index} className={styles.clientCard}>
          <Image src={Photo} alt="Client Photo" width={64} height={64} />
          <h4 className={styles.clientName}>{client.name}</h4>
          <p className={styles.clientAge}>{client.age} y.o.</p>
          <hr className={styles.customHr} />
          <p className={styles.yearsOfTraining}>
            {client.yearsOfTraining} Years of training
          </p>
          <Link
            href={`/clients/${formatClientNameForUrl(client.name)}`}
            passHref
          >
            <button className={styles.clientBtn}>View activity</button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ClientsList;
