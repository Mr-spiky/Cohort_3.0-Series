import React from "react";


const ProductCard = ({ product,setCardItems }) => {



  return (
    <div className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="bg-gray-100 p-5">
        <img
          src={product.image}
          alt={product.title}
          className="h-52 w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="space-y-3 p-5">
        <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-600">
          {product.category}
        </span>

        <h2 className="line-clamp-2 text-lg font-bold">
          {product.title}
        </h2>

        <p className="line-clamp-3 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-indigo-600">
            ${product.price}
          </span>

          <div className="text-right">
            <p className="text-yellow-500">
              ⭐ {product.rating.rate}
            </p>

            <p className="text-xs text-gray-500">
              {product.rating.count} Reviews
            </p>
          </div>
        </div>

        <button onClick={() => setCardItems((prev) =>[...prev, product])} className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;