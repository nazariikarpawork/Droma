// SearchSortAdd.js
import React, { useState } from "react";
import styles from "./SearchSortAdd.module.scss";
import AddIcon from "../../../../public/images/Plus.svg";
import Image from "next/image";

interface SearchSortAddProps {
  showAddButton?: boolean;
  onSearch?: (searchText: string) => void;
  onSort?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onAddClick?: () => void;
  sortOptions?: { value: string; label: string }[];
  selectedSortOption?: string;
}

const SearchSortAdd: React.FC<SearchSortAddProps> = ({
  showAddButton = true,
  onSearch,
  onSort,
  onAddClick,
  sortOptions = [],
  selectedSortOption,
}) => {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const searchText = event.target.value;
    if (onSearch) {
      onSearch(searchText);
    }
  };

  return (
    <div className={styles.box}>
      <div className={styles.searchSortAddComponent}>
        <input
          type="text"
          placeholder="Search"
          onChange={handleSearchChange}
          className={styles.searchInput}
        />
        <div className={styles.sordAddBox}>
          <select
            onChange={onSort}
            value={selectedSortOption}
            className={styles.sortSelect}
          >
            <option value="" disabled>
              Sort by
            </option>
            {sortOptions.map((option) => (
              <option value={option.value} key={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {showAddButton && (
            <button onClick={onAddClick} className={styles.addButton}>
              <Image
                src={AddIcon}
                alt="Add"
                width="24"
                height="24"
                style={{ marginRight: "8px", marginBottom: "1px" }}
              />
              <p>Add</p>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchSortAdd;
