import { NextPage } from "next"
import { SearchSortAdd } from "../(components)"

const MyClients:NextPage = () => {
  return (
    <div>
    <SearchSortAdd
      showAddButton={false}
    />
  </div>
  )
}

export default MyClients