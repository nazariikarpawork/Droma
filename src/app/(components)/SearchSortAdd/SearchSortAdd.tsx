"use client";

import React from "react";
import styles from "./SearchSortAdd.module.scss";
import AddIcon from "../../../../public/images/Plus.svg";
import Image from "next/image";

interface SearchSortAddProps {
  showAddButton?: boolean;
  onSearch?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onSort?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onAddClick?: () => void;
}

const SearchSortAdd: React.FC<SearchSortAddProps> = ({
  showAddButton = true,
  onSearch,
  onSort,
  onAddClick,
}) => {
  return (
    <div className={styles.box}>
    <div className={styles.searchSortAddComponent}>
      <input
        type="text"
        placeholder="Search"
        onChange={onSearch}
        className={styles.searchInput}
      />
      <div className={styles.sordAddBox}>
        <select onChange={onSort} className={styles.sortSelect}>
          <option value="" disabled>
            Sort by
          </option>
          <option value="option1">Option 1</option>
          <option value="option2">Option 2</option>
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
