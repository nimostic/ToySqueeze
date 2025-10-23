import React, { use } from "react";
import { Link } from "react-router";

const categoriesPromise = fetch("/toys.json").then((res) => res.json());

const Categories = () => {
  const data = use(categoriesPromise);
  const uniqueCategories = Object.values(
    data.reduce((acc, toy) => {
      if (!acc[toy.Category]) {
        acc[toy.Category] = { name: toy.Category, id: toy.categoryId };
      }
      return acc;
    }, {})
  );

  // console.log(uniqueCategories);

  return (
    <div className="flex flex-col h-60 md:h-80 lg:h-120 overflow-y-auto gap-2 mt-2">
      {uniqueCategories.map((category, index) => (
        <Link
          to={`/category/${category.id}`}
          key={index}
          className="p-2 bg-gray-100 rounded hover:bg-blue-100 cursor-pointer transition-colors"
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
};

export default Categories;
