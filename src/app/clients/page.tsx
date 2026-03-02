"use client";
import React, { useEffect, useState } from "react";
import { NextPage } from "next";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { fetchAllClients } from "@/redux/client/client.slice";
import { SearchSortAdd, Title } from "../(components)";
import ClientsList from "./(components)/ClientList/ClientList";
import NoClients from "./(components)/NoClients/NoClients";
import { clearClientData } from "@/redux/clientInfo/clientInfo.slice";

type Client = {
  profile: any;
  user: {
    profile: {
      fullname: string;
    };
    status: boolean;
    _id: string;
    provider: string;
  };
  yearsOfTraining: string;
  age: string;
};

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
        // Accessing fullname inside user.profile
        return (a.user.profile.fullname || "").localeCompare(
          b.user.profile.fullname || ""
        );
      default:
        // If sort option is not recognized, do not sort and keep the original order
        return 0;
    }
  });

  return sortedClients;
}

const MyClients: NextPage = () => {
  const dispatch = useDispatch();
  // const { clients: fetchedClients } = useSelector(
  //   (state: RootState) => state.client.clients
  // );
  const { clients: fetchedClients, isLoading } = useSelector((state: RootState) => state.client.clients);
  const clientCount = useSelector(
    (state: RootState) => state.client.clients?.userCount
  );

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


    // if (isLoading) {
    //   if (true) {
    //   return <PageContentLoader />; // Індикатор завантаження
    // }
  if (clientCount === 0) {
    return <NoClients text="You have no clients yet" />;
  }
  

  return (
    <>
      {/* <Title text="My Clients" number={sortedAndFilteredClients.length} /> */}
      <Title text="My Clients" number={clientCount} />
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
      <ClientsList clients={sortedAndFilteredClients} />
    </>
  );
};

export default React.memo(MyClients);
