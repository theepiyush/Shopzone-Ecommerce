import { Heart, ShoppingCart, Star } from "lucide-react";

function ProductCard({ product, onAddToCart }) {
  const handleAddClick = () => {
    onAddToCart(product);
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center bg-slate-50 p-6">

        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />

        {/* Wishlist */}
        <button
          type="button"
          className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm transition hover:bg-red-50 hover:text-red-500"
          aria-label="Add to wishlist"
        >
          <Heart size={19} />
        </button>

      </div>

      {/* Product Information */}
      <div className="p-5">

        {/* Category */}
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-blue-600">
          {product.category}
        </p>

        {/* Product Name */}
        <h3 className="line-clamp-2 min-h-12 font-semibold text-slate-900">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-2">

          <div className="flex items-center gap-1 text-amber-400">

            <Star
              size={16}
              fill="currentColor"
            />

            <span className="text-sm font-medium text-slate-700">
              {product.rating?.rate}
            </span>

          </div>

          <span className="text-sm text-slate-400">
            ({product.rating?.count})
          </span>

        </div>

        {/* Price + Add Button */}
        <div className="mt-4 flex items-center justify-between">

          <span className="text-2xl font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={handleAddClick}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95"
          >
            <ShoppingCart size={17} />

            Add
          </button>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;