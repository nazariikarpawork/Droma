import { Client } from "@/app/(svg)/AllSvg";
import styles from './NoClient.module.scss'

const NoClients: React.FC = () => {
  return (
    <div className={styles.container}>
      <Client />
      <p className={styles.noClientText}>You have no clients yet</p>
    </div>
  );
};

export default NoClients;
