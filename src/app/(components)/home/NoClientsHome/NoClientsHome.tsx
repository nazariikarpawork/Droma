import styles from './NoClientsHome.module.scss'
import { Home } from '@/app/(svg)/AllSvg';

interface Text{
  text: string
}

const NoHomeClients: React.FC<Text> = ({text}) => {
  return (
    <div className={styles.container}>
      {/* <Client /> */}
    <div className={styles.imageBox}>
    <Home/>
    </div>
      
      <p className={styles.noClientHomeText}>{text}</p>
    </div>
  );
};

export default NoHomeClients;
