import React, { useState } from "react";
import { NavLink, useLoaderData } from "react-router";
import useProduct from "../Hook/useProduct";
import Product from "../Component/Product";
import Skeleton from "../Component/Skeleton";

const Products = () => {
  const { products, loading, error } = useProduct();
  const [search,setSearch] = useState('');
  const items = search.trim().toLocaleLowerCase();

  const searchProducts = search ? products.filter(  product => product.name.toLocaleLowerCase().includes(items)) : products ;  

  


  return (
    <div>
      
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold">
          All Products{" "}
          <span className="text-sm text-gray-500">
            ({searchProducts.length}) Products Found
          </span>
        </h1>

        <label className="input">
          
          <input value={search}
          onChange={(e)=>setSearch(e.target.value)} type="search" placeholder="Search" />
        </label>
      </div>

      {
        loading ? <Skeleton count={16}></Skeleton> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-4 md:py-8 lg:py-12 ">
        {searchProducts.map((product) => (
          <Product key={product.id} product={product}></Product>
        ))}
      </div>
      }
     
    </div>
  );
};

export default Products;
