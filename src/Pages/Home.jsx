import React from "react";
import { NavLink, useLoaderData } from "react-router";
import Product from "../Component/Product";
import useProduct from "../Hook/useProduct";
import Skeleton from "../Component/Skeleton";

const Home = () => {
  const { products, loading, error } = useProduct();

  const products1 = products.slice(0, 6);
  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold">Featured Products</h1>
        <NavLink to="/products">
          <button className="btn btn-outline">See All Products</button>
        </NavLink>
      </div>
      {loading ? (
        <Skeleton></Skeleton>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-4 md:py-8 lg:py-12 ">
          {products1.map((product) => (
            <Product key={product.id} product={product}></Product>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
