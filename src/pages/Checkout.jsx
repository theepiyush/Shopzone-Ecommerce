import { Link } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import {
  removeFromCart,
  updateQuantity,
} from "../store/cartSlice";

import { formatPrice } from "../utils/currency";

function CartPage() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Subtotal
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // Shipping
  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= 100
        ? 0
        : 5.99;

  // Tax
  const tax = subtotal * 0.08;

  // Final total
  const total = subtotal + shipping + tax;

  // Quantity update
  const handleQuantityChange = (id, quantity) => {
    dispatch(
      updateQuantity({
        id,
        quantity,
      })
    );
  };

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-10 text-center shadow-sm">

          <ShoppingBag
            size={64}
            className="mx-auto text-slate-300"
          />

          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-slate-500">
            Looks like you haven't added anything
            to your cart yet.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Continue Shopping
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-slate-900">
          Shopping Cart
        </h1>

        <p className="mt-2 text-slate-500">
          {cartItems.length} different product
          {cartItems.length !== 1 ? "s" : ""}
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">

          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-2">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >

                {/* Product Image */}
                <div className="flex h-32 w-full items-center justify-center rounded-xl bg-slate-50 p-4 sm:w-32">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />

                </div>

                {/* Product Details */}
                <div className="flex-1">

                  <h2 className="font-semibold text-slate-900">
                    {item.title}
                  </h2>

                  {/* Product Price */}
                  <p className="mt-2 text-lg font-bold text-blue-600">
                    {formatPrice(item.price)}
                  </p>

                  {/* Quantity */}
                  <div className="mt-4 flex items-center gap-3">

                    <span className="text-sm text-slate-500">
                      Quantity:
                    </span>

                    <div className="flex items-center rounded-lg border border-slate-300">

                      {/* Minus */}
                      <button
                        type="button"
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            item.quantity - 1
                          )
                        }
                        className="p-2 transition hover:bg-slate-100"
                      >
                        <Minus size={16} />
                      </button>

                      {/* Quantity */}
                      <span className="min-w-10 text-center font-semibold">
                        {item.quantity}
                      </span>

                      {/* Plus */}
                      <button
                        type="button"
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            item.quantity + 1
                          )
                        }
                        className="p-2 transition hover:bg-slate-100"
                      >
                        <Plus size={16} />
                      </button>

                    </div>

                  </div>

                </div>

                {/* Total + Remove */}
                <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">

                  {/* Item Total */}
                  <p className="text-lg font-bold text-slate-900">
                    {formatPrice(
                      item.price * item.quantity
                    )}
                  </p>

                  {/* Remove */}
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(
                        removeFromCart(item.id)
                      )
                    }
                    className="flex items-center gap-2 text-sm font-medium text-red-500 transition hover:text-red-700"
                  >
                    <Trash2 size={17} />
                    Remove
                  </button>

                </div>

              </div>
            ))}

          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold text-slate-900">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">

              {/* Subtotal */}
              <div className="flex justify-between text-slate-600">

                <span>Subtotal</span>

                <span>
                  {formatPrice(subtotal)}
                </span>

              </div>

              {/* Shipping */}
              <div className="flex justify-between text-slate-600">

                <span>Shipping</span>

                <span>
                  {shipping === 0
                    ? "FREE"
                    : formatPrice(shipping)}
                </span>

              </div>

              {/* Tax */}
              <div className="flex justify-between text-slate-600">

                <span>Tax</span>

                <span>
                  {formatPrice(tax)}
                </span>

              </div>

              {/* Total */}
              <div className="border-t border-slate-200 pt-4">

                <div className="flex justify-between">

                  <span className="text-lg font-bold text-slate-900">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-blue-600">
                    {formatPrice(total)}
                  </span>

                </div>

              </div>

            </div>

            {/* Checkout */}
            <Link
              to="/checkout"
              className="mt-6 block w-full rounded-xl bg-blue-600 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
            >
              Proceed to Checkout
            </Link>

          </aside>

        </div>

      </div>

    </main>
  );
}

export default CartPage;