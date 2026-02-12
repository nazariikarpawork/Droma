"use client";
import { NextPage } from "next";
import { SearchSortAdd, Title } from "../(components)";
import ClientsList from "./(components)/ClientList/ClientList";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { Client } from "@/redux/client/client.slice";
import NoClients from "./(components)/NoClients/NoClients";
import React from "react";

const MyClients: NextPage = () => {
  const fetchedClients = useSelector(
    (state: RootState) => state.client.clients
  ) as Client[];

  return (
    <>
      {fetchedClients.userCount === 0 ? (
        <NoClients />
      ) : (
        <>
          <Title text="My Clients" number={fetchedClients.userCount} />
          <SearchSortAdd showAddButton={false} />
          <ClientsList />
        </>
      )}
    </>
  );
};

export default React.memo(MyClients);
