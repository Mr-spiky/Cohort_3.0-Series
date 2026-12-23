import React from "react";
import { useNavigate } from "react-router";


const ProductsCard = ({ productsData }) => {
  const { title, image, price, category, description, rating } = productsData;

  let navigate = useNavigate();

  return (
    <div className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500 hover:shadow-indigo-500/20">
      {/* Image */}
      <div onClick={() => navigate(`/detail/${productsData.id}`)} className="flex h-64 items-center justify-center bg-zinc-950 p-6">
        <img
          src={image}
          alt={title}
          className="h-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="space-y-4 p-5">
        {/* Category */}
        <span className="inline-block rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold capitalize text-indigo-400">
          {category}
        </span>

        {/* Title */}
        <h2 className="line-clamp-2 text-lg font-bold text-white">
          {title}
        </h2>

        {/* Description */}
        <p className="line-clamp-3 text-sm text-zinc-400">
          {description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-emerald-500 px-2 py-1 text-sm font-semibold text-white">
              ⭐ {rating.rate}
            </span>

            <span className="text-sm text-zinc-500">
              {rating.count} Reviews
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
          <span className="text-2xl font-bold text-white">
            ${price}
          </span>

          <button className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
