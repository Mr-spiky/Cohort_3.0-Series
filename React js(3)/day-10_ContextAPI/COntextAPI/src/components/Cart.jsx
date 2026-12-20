import React from "react";

const Cart = ({ cardItems }) => {
  const total = cardItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-3xl font-bold">🛒 Shopping Cart</h1>

        {cardItems.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            <h2 className="text-2xl font-semibold text-gray-600">
              Your Cart is Empty
            </h2>
            <p className="mt-2 text-gray-500">
              Add some products to your cart.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-2">
              {cardItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-5 rounded-xl bg-white p-4 shadow"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-28 w-28 rounded-lg object-contain bg-gray-100 p-2"
                  />

                  <div className="flex-1">
                    <h2 className="line-clamp-2 text-lg font-semibold">
                      {item.title}
                    </h2>

                    <p className="mt-1 text-sm capitalize text-gray-500">
                      {item.category}
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <span className="text-xl font-bold text-indigo-600">
                        ${item.price}
                      </span>

                      <span className="rounded bg-yellow-100 px-2 py-1 text-sm text-yellow-700">
                        ⭐ {item.rating.rate}
                      </span>
                    </div>
                  </div>

                  <button className="rounded-lg bg-red-500 px-4 py-2 text-white transition hover:bg-red-600">
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-xl bg-white p-6 shadow">
              <h2 className="mb-5 text-2xl font-bold">
                Order Summary
              </h2>

              <div className="mb-3 flex justify-between">
                <span>Items</span>
                <span>{cardItems.length}</span>
              </div>

              <div className="mb-3 flex justify-between">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="mb-3 flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <hr className="my-4" />

              <div className="mb-6 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;