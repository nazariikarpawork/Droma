import React from "react";
import Select, {
  components as defaultComponents,
  DropdownIndicatorProps,
  StylesConfig,
} from "react-select";
import "./CustomSelect.scss";
import { SelectArrow, SortArrow } from "@/app/(svg)/AllSvg";

interface Option {
  value: string;
  label: string;
}

interface CustomSelectProps {
  options: Option[];
  onChange: (option: Option | null) => void;
  value: Option | null;
  noOptionText: string;
  placeholder: string;
  sort?: boolean;
  border?: boolean;
  colorBlack?: boolean;
}

const CustomDropdownIndicator = ({
  sort,
  ...props
}: DropdownIndicatorProps<Option, false> & { sort: boolean }) => {
  return (
    <defaultComponents.DropdownIndicator {...props}>
      {sort ? <SortArrow /> : <SelectArrow />}
    </defaultComponents.DropdownIndicator>
  );
};

const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  onChange,
  value,
  noOptionText,
  placeholder,
  sort = false,
  border = true,
  colorBlack = false,
}) => {
  const customComponents = {
    DropdownIndicator: (props: DropdownIndicatorProps<Option, false>) => (
      <CustomDropdownIndicator {...props} sort={sort} />
    ),
  };

  const customStyles: StylesConfig<Option, false> = {
    control: (provided) => ({
      ...provided,
      border: !border ? "0" : provided.border,
      boxShadow: !border ? "none" : provided.boxShadow,
      "&:hover": {
        border: !border ? "0" : provided.border,
      },
    }),
    // The menu is portalled to <body> so cards/modals with their own
    // stacking context can't paint over it; keep it above react-modal.
    menuPortal: (provided) => ({ ...provided, zIndex: 10000 }),
    placeholder: (provided) => ({
      ...provided,
      color: colorBlack ? "#fff" : "rgba(255, 255, 255, 0.42)",
    }),
  };

  return (
    <Select
      options={options}
      onChange={onChange}
      value={value}
      className={`react-select-container ${!border ? "no-border" : ""}`}
      classNamePrefix="react-select"
      noOptionsMessage={() => noOptionText}
      components={customComponents}
      styles={customStyles}
      placeholder={placeholder}
      menuPortalTarget={typeof document !== "undefined" ? document.body : null}
      menuPlacement="auto"
    />

    // <div class="react-select-container">
    //   <div class="react-select__control">
    //     <div class="react-select__value-container">...</div>
    //     <div class="react-select__indicators">...</div>
    //   </div>
    //   <div class="react-select__menu">
    //     <div class="react-select__menu-list">
    //       <div class="react-select__option">...</div>
    //     </div>
    //   </div>
    // </div>
  );
};

export default CustomSelect;
