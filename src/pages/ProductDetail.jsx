import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../store/cartSlice";
import { toggleWishlist } from "../store/wishlistSlice";
import { fetchProducts } from "../store/productSlice";
import { formatPrice } from "../utils/currency";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    items: products,
    loading,
    error,
  } = useSelector((state) => state.products);

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  // Load products if they are not already available
  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  // Find product
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Loading
  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"></div>

          <p className="mt-5 text-lg text-slate-500">
            Loading product...
          </p>

        </div>
      </main>
    );
  }

  // API Error
  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-red-200 bg-white p-10 text-center shadow-sm">

          <h1 className="text-2xl font-bold text-red-600">
            Failed to Load Product
          </h1>

          <p className="mt-2 text-slate-500">
            {error}
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <ArrowLeft size={18} />
            Back to Products
          </Link>

        </div>
      </main>
    );
  }

  // Product not found
  if (!product) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

          <h1 className="text-2xl font-bold text-slate-900">
            Product Not Found
          </h1>

          <p className="mt-2 text-slate-500">
            The product you're looking for does not exist.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <ArrowLeft size={18} />
            Back to Products
          </Link>

        </div>
      </main>
    );
  }

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Back */}
        <Link
          to="/products"
          className="mb-8 inline-flex items-center gap-2 font-medium text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        {/* Product */}
        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">

          {/* Image */}
          <div className="flex min-h-[500px] items-center justify-center bg-slate-50 p-10">

            <img
              src={product.image}
              alt={product.title}
              className="max-h-[500px] w-full object-contain transition duration-300 hover:scale-105"
            />

          </div>

          {/* Details */}
          <div className="flex flex-col justify-center p-8 lg:p-12">

            {/* Category */}
            <p className="font-semibold uppercase tracking-wider text-blue-600">
              {product.category}
            </p>

            {/* Title */}
            <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              {product.title}
            </h1>

            {/* Rating */}
            {product.rating && (
              <div className="mt-5 flex items-center gap-3">

                <div className="flex items-center gap-1">

                  <Star
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  <span className="font-semibold text-slate-800">
                    {product.rating.rate}
                  </span>

                </div>

                <span className="text-slate-500">
                  ({product.rating.count} reviews)
                </span>

              </div>
            )}

            {/* Price */}
            <p className="mt-6 text-4xl font-bold text-slate-900">
  {formatPrice(product.price)}
</p>

            {/* Description */}
            <p className="mt-6 leading-7 text-slate-600">
              {product.description}
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              {/* Add to Cart */}
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99]"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>

              {/* Wishlist */}
              <button
                type="button"
                onClick={handleWishlist}
                className={`flex items-center justify-center gap-2 rounded-xl border px-6 py-4 font-semibold transition ${
                  isWishlisted
                    ? "border-red-200 bg-red-50 text-red-500"
                    : "border-slate-300 text-slate-700 hover:border-red-300 hover:text-red-500"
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

                {isWishlisted
                  ? "Wishlisted"
                  : "Wishlist"}
              </button>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default ProductDetail;