import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { formatPrice } from "../utils/currency";
import { removeFromWishlist } from "../store/wishlistSlice";
import { addToCart } from "../store/cartSlice";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8">

          <p className="font-semibold uppercase tracking-wider text-red-500">
            Your Favorites
          </p>

          <div className="mt-2 flex items-center gap-3">

            <Heart
              size={30}
              className="fill-red-500 text-red-500"
            />

            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              My Wishlist
            </h1>

          </div>

          <p className="mt-2 text-slate-600">
            Products you saved for later.
          </p>

        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">

            <div className="flex justify-center">

              <div className="rounded-full bg-red-50 p-5">

                <Heart
                  size={45}
                  className="text-red-400"
                />

              </div>

            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">
              Your Wishlist is Empty
            </h2>

            <p className="mx-auto mt-2 max-w-md text-slate-500">
              Save your favorite products here and
              come back to them anytime.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <ShoppingCart size={19} />
              Explore Products
            </Link>

          </div>
        ) : (
          <>
            {/* Wishlist Count */}
            <div className="mb-5">

              <p className="text-sm text-slate-500">
                {wishlistItems.length}{" "}
                {wishlistItems.length === 1
                  ? "product"
                  : "products"}{" "}
                saved
              </p>

            </div>

            {/* Products */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {wishlistItems.map((product) => (
                <article
                  key={product.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >

                  {/* Image */}
                  <div className="relative flex h-64 items-center justify-center bg-slate-50 p-6">

                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />

                    {/* Remove */}
                    <button
                      type="button"
                      onClick={() =>
                        handleRemove(product.id)
                      }
                      className="absolute right-4 top-4 rounded-full bg-white p-2 text-red-500 shadow-sm transition hover:bg-red-50"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 size={19} />
                    </button>

                  </div>

                  {/* Details */}
                  <div className="p-5">

                    {/* Category */}
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      {product.category}
                    </p>

                    {/* Title */}
                    <h2 className="mt-2 line-clamp-2 min-h-[48px] text-lg font-semibold text-slate-900">
                      {product.title}
                    </h2>

                    {/* Rating */}
                    {product.rating && (
                      <div className="mt-3 flex items-center gap-2">

                        <span className="text-sm font-medium text-slate-700">
                          ⭐ {product.rating.rate}
                        </span>

                        <span className="text-sm text-slate-400">
                          ({product.rating.count})
                        </span>

                      </div>
                    )}

                    {/* INR Price */}
                    <p className="mt-4 text-2xl font-bold text-slate-900">
                      {formatPrice(product.price)}
                    </p>

                    {/* Add to Cart */}
                    <button
                      type="button"
                      onClick={() =>
                        handleAddToCart(product)
                      }
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99]"
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>

                  </div>

                </article>
              ))}

            </div>
          </>
        )}

      </div>

    </main>
  );
}

export default Wishlist;