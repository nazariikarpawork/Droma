import { NextPage } from "next";
import { SearchSortAdd, Title } from "../(components)";

const MyClients: NextPage = () => {
  return (
    <div>
      <Title text="My Clients" number={43} />
      <SearchSortAdd showAddButton={false} />
    </div>
  );
};

export default MyClients;
