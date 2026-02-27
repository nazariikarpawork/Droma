import React from 'react';
import Select, { DropdownIndicatorProps, GroupBase, SingleValue, components } from 'react-select';
import './CustomSelect.scss'
import { SelectArrow } from '@/app/(svg)/AllSvg';

interface Option {
  value: string;
  label: string;
}

interface CustomSelectProps {
  options: Option[];
  onChange: (option: SingleValue<Option>) => void;
  value: Option | null; 
  noOptionText: string;
  placeholder: string
}

const DropdownIndicator = (props: React.JSX.IntrinsicAttributes & DropdownIndicatorProps<unknown, boolean, GroupBase<unknown>>) => {
    return (
      <components.DropdownIndicator {...props}>
        <SelectArrow />
      </components.DropdownIndicator>
    );
  };
  

const CustomSelect: React.FC<CustomSelectProps> = ({ options, onChange, value, noOptionText, placeholder }) => {
  return (
    <Select
      options={options}
      onChange={onChange}
      value={value}
      className="react-select-container"
      classNamePrefix="react-select"
      noOptionsMessage={()=> noOptionText}
      components={{ DropdownIndicator }}
      placeholder={placeholder}
    />

    // How it looks in Web

    // <div class="react-select-container">
    //     <div class="react-select__control">
    //         <div class="react-select__value-container">...</div>
    //         <div class="react-select__indicators">...</div>
    //     </div>
    //     <div class="react-select__menu">
    //         <div class="react-select__menu-list">
    //         <div class="react-select__option">...</div>
    //         </div>
    //     </div>
    // </div>
  );
};

export default CustomSelect;
