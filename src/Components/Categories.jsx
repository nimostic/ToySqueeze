import React, { use } from "react";

const categoriesPromise = fetch("/toys.json").then((res) => res.json());

const Categories = () => {
  const data = use(categoriesPromise);
  return (
    <div className="flex flex-col h-60 md:h-80 lg:h-120 overflow-y-auto gap-2 mt-2 ">
        {
            data.map((categoryDetails) => <h1 className="p-2 bg-gray-100 rounded hover:bg-blue-100 cursor-pointer transition-colors">{categoryDetails.Category}</h1>)
        }
  </div>
  );
};

export default Categories;


