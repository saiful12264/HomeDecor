import React from "react";
import { useParams } from "react-router";
import useProduct from "../Hook/useProduct";

const ProductDetails = () => {
  const { id } = useParams();
  const { products } = useProduct();

  const singleProduct = products.find((p) => p.id === Number(id)) || {};
  const { category, image, name, price, description } = singleProduct;

  const handleAddtoLocal = () => {
    const existingList = JSON.parse(localStorage.getItem("wishList"));
    let addList = [];

    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === singleProduct.id);

      if (isDuplicate) return alert("Sorry Vaii !!!");
      addList = [...existingList, singleProduct];
    } else {
      addList.push(singleProduct);
    }

    localStorage.setItem("wishList", JSON.stringify(addList));
  };
  return (
    <div className="card bg-base-100 border shadow-sm ">
      {/* <figure className="h-84 overflow-hidden">
        <img className="w-full  object-cover" src={image} alt="Shoes" />
      </figure> */}
      <figure className="h-84 overflow-hidden">
        <img className="w-full object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>Category : {category}</p>
        <p>Price : $ {price}</p>
        <p> {description}</p>
        <div className="card-actions justify-end">
          <button onClick={handleAddtoLocal} className="btn btn-outline">
            Add to WishList
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
