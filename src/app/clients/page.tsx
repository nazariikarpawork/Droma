"use client";
import React, { useEffect, useState } from "react";
import { NextPage } from "next";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { RootState } from "@/redux/store";
import { Client, fetchAllClients } from "@/redux/client/client.slice";
import { PageIntro, SearchSortAdd } from "../(components)";
import ClientsList from "./(components)/ClientList/ClientList";
import NoClients from "./(components)/NoClients/NoClients";
import { clearClientData } from "@/redux/clientInfo/clientInfo.slice";

function useSortedFilteredClients(
  clients: Client[],
  sortOption: string,
  searchQuery: string
) {
  const filteredClients = clients.filter((client) =>
    client.user.profile.fullname
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const sortedClients = filteredClients.sort((a, b) => {
    switch (sortOption) {
      case "latest":
        return (
          (b.user.createdAt ? new Date(b.user.createdAt).getTime() : 0) -
          (a.user.createdAt ? new Date(a.user.createdAt).getTime() : 0)
        );
      case "oldest":
        return (
          (a.user.createdAt ? new Date(a.user.createdAt).getTime() : 0) -
          (b.user.createdAt ? new Date(b.user.createdAt).getTime() : 0)
        );
      case "alphabetical":
        return (a.user.profile.fullname || "").localeCompare(
          b.user.profile.fullname || ""
        );
      default:
        return 0;
    }
  });

  return sortedClients;
}

const MyClients: NextPage = () => {
  const dispatch = useAppDispatch();

  // [] until fetchAllClients lands.
  const trainerClients = useAppSelector((state: RootState) => state.client.clients);
  const fetchedClients = Array.isArray(trainerClients) ? undefined : trainerClients.clients;
  const clientCount = Array.isArray(trainerClients) ? undefined : trainerClients.userCount;

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("");

  useEffect(() => {
    if (!fetchedClients) {
      dispatch(fetchAllClients());
    }

    return () => {
      dispatch(clearClientData());
    };
  }, [dispatch, fetchedClients, clientCount]);

  const sortedAndFilteredClients = useSortedFilteredClients(
    fetchedClients || [],
    sortOption,
    searchQuery
  );

  const handleSearch = (query: string) => setSearchQuery(query.toLowerCase());
  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) =>
    setSortOption(event.target.value);
  if (clientCount === 0) {
    return (
      <>
        <PageIntro num="02" kicker="Clients" title="My Clients" />
        <NoClients text="You have no clients yet" />
      </>
    );
  }
  

  return (
    <>
      <PageIntro
        num="02"
        kicker={clientCount !== undefined ? `${clientCount} clients` : "Clients"}
        title="My Clients"
        description="Everyone training on your programs."
      />
      <SearchSortAdd
        showAddButton={false}
        onSearch={handleSearch}
        onSort={handleSortChange}
        sortOptions={[
          { value: "latest", label: "Latest first" },
          { value: "oldest", label: "Oldest first" },
          { value: "alphabetical", label: "Title A-Z" },
        ]}
        selectedSortOption={sortOption}
      />
      <ClientsList clients={sortedAndFilteredClients} isLoading={!fetchedClients} />
    </>
  );
};

export default React.memo(MyClients);
