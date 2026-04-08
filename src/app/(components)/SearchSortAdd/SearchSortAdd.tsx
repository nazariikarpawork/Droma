import React, { useState } from "react";
import styles from "./SearchSortAdd.module.scss";
import AddIcon from "../../../../public/images/Plus.svg";
import Image from "next/image";
import { CustomSelect } from "../index";

// Not "Option": that name is the DOM's <option> constructor.
interface SortOption {
  value: string;
  label: string;
}

interface SearchSortAddProps {
  showAddButton?: boolean;
  onSearch?: (searchText: string) => void;
  onSort?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onAddClick?: () => void;
  sortOptions?: SortOption[];
  selectedSortOption?: string;
}

const SearchSortAdd: React.FC<SearchSortAddProps> = ({
  showAddButton = true,
  onSearch,
  sortOptions = [],
  selectedSortOption,
  onAddClick,
  onSort,
}) => {
  const [selectedOption, setSelectedOption] = useState<SortOption | null>(
    sortOptions.find((option) => option.value === selectedSortOption) || null
  );

  const handleSortChange = (selectedOption: SortOption | null) => {
    if (selectedOption) {
      if (typeof onSort === "function") {
        onSort({ target: { value: selectedOption.value } } as any);
      }
      setSelectedOption(selectedOption);
    }
  };

  return (
    <div className={styles.box}>
      <div className={styles.searchSortAddComponent}>
        <input
          type="text"
          placeholder="Search"
          onChange={(e) => onSearch && onSearch(e.target.value)}
          className={styles.searchInput}
        />
        {/* <div className={styles.sortAddBox}> */}
        <div className={`${styles.sortAddBox} ${showAddButton ? "": styles.onlySort }`}>
        <div className={styles.sortSelect}>
            <CustomSelect
              options={sortOptions}
              onChange={handleSortChange}
              value={selectedOption}
              noOptionText="Not found"
              placeholder="Sort by"
              sort={true}
              border={false}
              colorBlack={true}
            />
          </div>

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
