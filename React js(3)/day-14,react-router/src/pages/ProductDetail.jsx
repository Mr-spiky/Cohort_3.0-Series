import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

const ProductDetail = () => {
  const [singleProductData, setSingleProductData] = useState(null);

  const { id } = useParams();

  const getSingleProductData = async () => {
    try {
      const res = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );
      setSingleProductData(res.data);
    } catch (error) {
      console.log("Details api error", error);
    }
  };

  useEffect(() => {
    getSingleProductData();
  }, []);

  if (!singleProductData) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950">
        <h1 className="text-2xl font-semibold text-white">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl lg:grid-cols-2">

        {/* Left Side */}
        <div className="flex items-center justify-center rounded-2xl bg-zinc-950 p-10">
          <img
            src={singleProductData.image}
            alt={singleProductData.title}
            className="h-[450px] object-contain transition duration-300 hover:scale-105"
          />
        </div>

        {/* Right Side */}
        <div className="flex flex-col justify-center">

          <span className="mb-4 w-fit rounded-full bg-indigo-600/20 px-4 py-1 text-sm font-medium capitalize text-indigo-400">
            {singleProductData.category}
          </span>

          <h1 className="text-4xl font-bold leading-tight">
            {singleProductData.title}
          </h1>

          <div className="mt-6 flex items-center gap-4">
            <div className="rounded-lg bg-emerald-500 px-3 py-1 font-semibold">
              ⭐ {singleProductData.rating.rate}
            </div>

            <p className="text-zinc-400">
              {singleProductData.rating.count} Reviews
            </p>
          </div>

          <h2 className="mt-8 text-5xl font-bold text-indigo-400">
            ${singleProductData.price}
          </h2>

          <p className="mt-8 leading-8 text-zinc-300">
            {singleProductData.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button className="rounded-xl bg-indigo-600 px-8 py-4 font-semibold transition hover:bg-indigo-700">
              Add to Cart
            </button>

            <button className="rounded-xl border border-zinc-700 px-8 py-4 font-semibold transition hover:bg-zinc-800">
              Buy Now
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 text-center">
            <div className="rounded-xl bg-zinc-800 p-4">
              <h3 className="text-lg font-bold">🚚</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Free Shipping
              </p>
            </div>

            <div className="rounded-xl bg-zinc-800 p-4">
              <h3 className="text-lg font-bold">🔄</h3>
              <p className="mt-2 text-sm text-zinc-400">
                7 Days Return
              </p>
            </div>

            <div className="rounded-xl bg-zinc-800 p-4">
              <h3 className="text-lg font-bold">🔒</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Secure Payment
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;