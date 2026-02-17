import { Client } from "@/app/(svg)/AllSvg";
import styles from './NoClient.module.scss'

interface Text{
  text: string
}

const NoClients: React.FC<Text> = ({text}) => {
  return (
    <div className={styles.container}>
      <div className={styles.imageBox}>
        <Client/>
      </div>
      
      <p className={styles.noClientText}>{text}</p>
    </div>
  );
};

export default NoClients;
