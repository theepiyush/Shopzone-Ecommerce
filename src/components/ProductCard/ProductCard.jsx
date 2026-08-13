import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { toggleWishlist } from "../../store/wishlistSlice";
import { formatPrice } from "../../utils/currency";

function ProductCard({ product, onAddToCart }) {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  const handleWishlist = (event) => {
    event.preventDefault();
    event.stopPropagation();

    dispatch(toggleWishlist(product));
  };

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    onAddToCart(product);
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <div className="relative flex h-72 items-center justify-center bg-slate-50 p-6">

        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            isWishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition ${
            isWishlisted
              ? "text-red-500"
              : "text-slate-700 hover:text-red-500"
          }`}
        >
          <Heart
            size={20}
            fill={
              isWishlisted
                ? "currentColor"
                : "none"
            }
          />
        </button>

      </div>

      {/* Product Details */}
      <div className="p-5">

        {/* Category */}
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          {product.category}
        </p>

        {/* Title */}
        <h3 className="mt-2 line-clamp-2 min-h-[48px] text-lg font-semibold text-slate-900">
          {product.title}
        </h3>

        {/* Rating */}
        {product.rating && (
          <div className="mt-3 flex items-center gap-2">

            <div className="flex items-center gap-1">

              <Star
                size={16}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="text-sm font-medium text-slate-700">
                {product.rating.rate}
              </span>

            </div>

            <span className="text-sm text-slate-400">
              ({product.rating.count} reviews)
            </span>

          </div>
        )}

        {/* Price */}
        <p className="mt-4 text-2xl font-bold text-slate-900">
          {formatPrice(product.price)}
        </p>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2">

          {/* View Details */}
          <Link
            to={`/products/${product.id}`}
            className="flex items-center justify-center rounded-xl border border-slate-300 px-4 py-3 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
          >
            View Details
          </Link>

          {/* Add To Cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-95"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;