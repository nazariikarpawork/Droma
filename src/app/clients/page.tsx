import { NextPage } from "next";
import { SearchSortAdd, Title } from "../(components)";
import ClientsList from "./(components)/ClientList/ClientList";

const MyClients: NextPage = () => {
  return (
    <div>
      <Title text="My Clients" number={43} />
      <SearchSortAdd showAddButton={false} />
      <ClientsList/>
    </div>
  );
};

export default MyClients;
