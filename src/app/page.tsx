import { NextPage } from "next";
import {
  NewClients,
  TopActiveClients,
  WeekStat,
  PopularProgramChart,
} from "./(components)/index";

const Home: NextPage = () => {
  return (
    <>
      <div>
        <TopActiveClients />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "40px",
        }}
      >
        <div style={{ width: "40%" }}>
          <WeekStat />
          <PopularProgramChart />
        </div>
        <div style={{ width: "57%" }}>
          <NewClients />
        </div>
      </div>
    </>
  );
};

export default Home;
