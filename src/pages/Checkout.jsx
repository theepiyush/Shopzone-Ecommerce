import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { CreditCard, MapPin, User } from "lucide-react";

import { formatPrice } from "../utils/currency";

function Checkout() {
  const navigate = useNavigate();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "cod",
  });

  const [error, setError] = useState("");

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= 100
        ? 0
        : 5.99;

  const tax = subtotal * 0.08;

  const total = subtotal + shipping + tax;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const {
      name,
      email,
      address,
      city,
      state,
      pincode,
    } = formData;

    if (
      !name.trim() ||
      !email.trim() ||
      !address.trim() ||
      !city.trim() ||
      !state.trim() ||
      !pincode.trim()
    ) {
      setError("Please fill in all delivery details.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (pincode.length !== 6) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }

    // Order completed
    navigate("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-10 text-center shadow-sm">

          <h1 className="text-3xl font-bold text-slate-900">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-slate-500">
            Add some products before proceeding to checkout.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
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
        <div className="mb-8">
          <p className="font-semibold uppercase tracking-wider text-blue-600">
            Secure Checkout
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Complete Your Order
          </h1>

          <p className="mt-2 text-slate-500">
            Enter your delivery and payment details.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Checkout Form */}
          <div className="lg:col-span-2">

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

              <form onSubmit={handleSubmit}>

                {/* Error */}
                {error && (
                  <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </div>
                )}

                {/* Customer Information */}
                <div className="flex items-center gap-2">
                  <User
                    size={20}
                    className="text-blue-600"
                  />

                  <h2 className="text-xl font-bold text-slate-900">
                    Customer Information
                  </h2>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">

                  {/* Name */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                </div>

                {/* Delivery */}
                <div className="mt-8 flex items-center gap-2">
                  <MapPin
                    size={20}
                    className="text-blue-600"
                  />

                  <h2 className="text-xl font-bold text-slate-900">
                    Delivery Address
                  </h2>
                </div>

                <div className="mt-5 space-y-5">

                  {/* Address */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Address
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House number, street, area"
                      rows="3"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">

                    {/* City */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        City
                      </label>

                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="City"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                      />
                    </div>

                    {/* State */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        State
                      </label>

                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="State"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                      />
                    </div>

                    {/* Pincode */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Pincode
                      </label>

                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        placeholder="6-digit pincode"
                        maxLength="6"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                      />
                    </div>

                  </div>

                </div>

                {/* Payment */}
                <div className="mt-8 flex items-center gap-2">
                  <CreditCard
                    size={20}
                    className="text-blue-600"
                  />

                  <h2 className="text-xl font-bold text-slate-900">
                    Payment Method
                  </h2>
                </div>

               <div className="mt-5 space-y-3">

  {/* Cash on Delivery */}
  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-300 p-4 transition hover:border-blue-500">
    <input
      type="radio"
      name="payment"
      value="cod"
      checked={formData.payment === "cod"}
      onChange={handleChange}
    />

    <div>
      <p className="font-semibold text-slate-900">
        Cash on Delivery
      </p>

      <p className="text-sm text-slate-500">
        Pay when your order arrives.
      </p>
    </div>
  </label>

  {/* Card */}
  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-300 p-4 transition hover:border-blue-500">
    <input
      type="radio"
      name="payment"
      value="card"
      checked={formData.payment === "card"}
      onChange={handleChange}
    />

    <div>
      <p className="font-semibold text-slate-900">
        Credit / Debit Card
      </p>

      <p className="text-sm text-slate-500">
        Pay securely using your card.
      </p>
    </div>
  </label>

  {/* UPI */}
  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-300 p-4 transition hover:border-blue-500">
    <input
      type="radio"
      name="payment"
      value="upi"
      checked={formData.payment === "upi"}
      onChange={handleChange}
    />

    <div>
      <p className="font-semibold text-slate-900">
        UPI
      </p>

      <p className="text-sm text-slate-500">
        Pay using UPI apps.
      </p>
    </div>
  </label>

</div>

                {/* Place Order */}
                <button
                  type="submit"
                  className="mt-8 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  Place Order
                </button>

              </form>

            </div>

          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold text-slate-900">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">

              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span>
                  {shipping === 0
                    ? "FREE"
                    : formatPrice(shipping)}
                </span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Tax</span>
                <span>
                  {formatPrice(tax)}
                </span>
              </div>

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

            <Link
              to="/cart"
              className="mt-6 block w-full rounded-xl border border-slate-300 py-3 text-center font-semibold text-slate-700 hover:bg-slate-50"
            >
              ← Back to Cart
            </Link>

          </aside>

        </div>

      </div>

    </main>
  );
}

export default Checkout;