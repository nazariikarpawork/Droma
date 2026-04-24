import React from 'react';
import { RotatingLines } from 'react-loader-spinner';

interface RotatingLoaderProps {
  // Accepted for existing callers, but RotatingLines sizes itself by width only.
  height: string;
  width: string;
}

const RotatingLoader: React.FC<RotatingLoaderProps> = ({ width }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      paddingTop: "20px",
    }}
  >
    <RotatingLines
      visible={true}
      width={width} 
      strokeWidth="3"
      strokeColor="#fa9bb6"
      animationDuration="0.75"
      ariaLabel="rotating-lines-loading"
    />
  </div>
);

export default RotatingLoader;
