import React from "react";
import { baseImgUrl } from "../constants";

const DetailDisplay = ({ title, data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>

      <div className="flex gap-5 flex-wrap">
        {data.map((item, index) => {
          const key = item.id || item.iso_3166_1 || item.iso_639_1 || item.name || index;

          return item.logo_path ? (
            <div key={key} className="bg-white py-1 px-2 rounded-md">
              <img
                className="w-[100px] object-contain h-[40px]"
                src={baseImgUrl + item.logo_path}
                alt={item.name}
              />
            </div>
          ) : (
            <span
              key={key}
              className="border py-1 px-2 rounded-md"
            >
              {item.name}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default DetailDisplay;
