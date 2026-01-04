import React from "react";

const ListField = ({ label, arr }) => {
  return (
    <div className="mt-10">
      <h2 className="font-semibold mb-2">{label}:</h2>
      <div className="flex flex-wrap gap-2">
        {arr.map((item) => (
          <span
            className="p-2 px-4 rounded-full text-white bg-gray-200 font-semibold"
            key={item.id}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ListField;
