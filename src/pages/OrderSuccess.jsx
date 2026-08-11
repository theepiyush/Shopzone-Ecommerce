import { CheckCircle, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

function OrderSuccess() {
 const orderNumber = "SZ-100001";
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16">

      <div className="mx-auto max-w-2xl">

        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">

          {/* Success Icon */}
          <div className="flex justify-center">
            <CheckCircle
              size={80}
              className="text-green-500"
            />
          </div>

          {/* Heading */}
          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            Order Placed Successfully!
          </h1>

          <p className="mt-3 text-slate-600">
            Thank you for shopping with ShopZone.
            Your order has been successfully placed.
          </p>

          {/* Order Number */}
          <div className="mt-8 rounded-xl bg-slate-50 p-5">

            <p className="text-sm text-slate-500">
              Order Number
            </p>

            <p className="mt-1 text-xl font-bold text-blue-600">
              {orderNumber}
            </p>

          </div>

          {/* Delivery Info */}
          <div className="mt-6 rounded-xl border border-slate-200 p-5 text-left">

            <div className="flex items-start gap-4">

              <div className="rounded-lg bg-blue-50 p-3">
                <ShoppingBag
                  size={24}
                  className="text-blue-600"
                />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  What's next?
                </h2>

                <p className="mt-1 text-sm text-slate-600">
                  Your order is being processed. You will
                  receive an update when your order is shipped.
                </p>
              </div>

            </div>

          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">

            <Link
              to="/products"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Continue Shopping
            </Link>

            <Link
              to="/"
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Back to Home
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}

export default OrderSuccess;