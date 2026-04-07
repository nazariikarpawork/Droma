import React from 'react';
import styles from './SprintsAndIntensity.module.scss'; 

interface SprintsIntensityProps {
  sprintsRecommended: boolean;
  intensityTitle?: string | null;
}

const SprintsAndIntensity: React.FC<SprintsIntensityProps> = ({ sprintsRecommended, intensityTitle }) => {
  return (
    <div className={styles.sprintsIntensityBox}>
      <ul>
        {sprintsRecommended && (
          <li>
            <p>Sprints recommended</p>
          </li>
        )}
        {intensityTitle && (
          <li>
            <p>Intensity: {intensityTitle}</p>
          </li>
        )}
      </ul>
    </div>
  );
};

export default SprintsAndIntensity;
