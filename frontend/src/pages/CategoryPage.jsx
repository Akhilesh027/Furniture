import React from "react";
import { useParams } from "react-router-dom";

function CategoryPage() {
  const { mainCategory, subCategory } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Category: {mainCategory}</h1>
      {subCategory && <h2>Subcategory: {subCategory}</h2>}
      {/* TODO: Fetch and display products based on mainCategory & subCategory */}
    </div>
  );
}

export default CategoryPage;
