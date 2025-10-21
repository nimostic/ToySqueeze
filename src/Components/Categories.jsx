import React, { use } from "react";

const categoriesPromise = fetch("/toys.json").then((res) => res.json());

const Categories = () => {
  const data = use(categoriesPromise);
  
  const uniqueCategories = [...new Set(data.map((toy) => toy.Category))];

  return (
    <div className="flex flex-col h-60 md:h-80 lg:h-120 overflow-y-auto gap-2 mt-2">
      {uniqueCategories.map((category, idx) => (
        <h1
          key={idx}
          className="p-2 bg-gray-100 rounded hover:bg-blue-100 cursor-pointer transition-colors"
        >
          {category}
        </h1>
      ))}
    </div>
  );
};

export default Categories;
