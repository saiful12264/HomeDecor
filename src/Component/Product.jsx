import React from "react";
import { NavLink } from "react-router";

const Product = ({product}) => {
    // console.log(product);
    const {category,image,name,price,id} = product;
  return (
    <div className="card bg-base-100 border shadow-sm hover:scale-105 transition ease-in-out">
      <figure className="h-48 overflow-hidden">
        <img className="w-full object-cover"
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
         <p>Category : {category}</p>
          <p>Price : $ {price}</p>
        <div className="card-actions justify-end">
          <NavLink to={`/product/${id}`}  className="btn btn-outline">View Details</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Product;
