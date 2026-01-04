import React from "react";

const InputField = ({ name, label, type = "text", min, max }) => {
  return (
    <div className="w-full">
      <div className="relative">
        <input
          type={type}
          id={name}
          name={name}
          className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-heading bg-transparent rounded-base border-1 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer border rounded-xl"
          placeholder=" "
          required
          min={min}
          max={max}
        />
        <label
          htmlFor={name}
          className="absolute text-sm text-body duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-neutral-primary px-2 peer-focus:px-2 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
        >
          {label}
        </label>
      </div>
    </div>
  );
};

export default InputField;
