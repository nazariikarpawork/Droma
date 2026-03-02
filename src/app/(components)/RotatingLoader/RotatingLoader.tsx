import React from 'react';
import { RotatingLines } from 'react-loader-spinner';

// Визначення інтерфейсу для пропсів
interface RotatingLoaderProps {
  height: string;
  width: string;
}

const RotatingLoader: React.FC<RotatingLoaderProps> = ({ height, width }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      paddingTop: "20px",
    }}
  >
    <RotatingLines
      visible={true}
      height={height} // Використання пропса height
      width={width} // Використання пропса width
      strokeWidth="5"
      strokeColor="grey"
      animationDuration="0.75"
      ariaLabel="rotating-lines-loading"
    />
  </div>
);

export default RotatingLoader;
