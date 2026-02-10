"use client";
import { NextPage } from "next";
import { SearchSortAdd, Title } from "../(components)";
import ClientsList from "./(components)/ClientList/ClientList";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { Client } from "@/redux/client/client.slice";

const MyClients: NextPage = () => {
  const fetchedClients = useSelector(
    (state: RootState) => state.client.clients
  ) as Client[];

  return (
    <div>
      <Title text="My Clients" number={fetchedClients.userCount} />
      <SearchSortAdd showAddButton={false} />
      <ClientsList />
    </div>
  );
};

export default MyClients;
