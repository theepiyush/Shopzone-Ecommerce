import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProductCard from "../components/ProductCard/ProductCard";

import {
  fetchProducts,
  setCategory,
  setSearch,
  setSortBy,
} from "../store/productSlice";

import { addToCart } from "../store/cartSlice";

function ProductList() {
  const dispatch = useDispatch();

  const {
    items,
    loading,
    error,
    search,
    category,
    sortBy,
  } = useSelector((state) => state.products);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  // Get unique categories
  const categories = useMemo(() => {
    return [
      "all",
      ...new Set(
        items.map((product) => product.category)
      ),
    ];
  }, [items]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...items];

    // Search
    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((product) =>
        product.title.toLowerCase().includes(query)
      );
    }

    // Category
    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "name") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    return result;
  }, [items, search, category, sortBy]);

  // Add product to cart
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-8">
          <p className="font-semibold uppercase tracking-wider text-blue-600">
            Our Collection
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Explore Products
          </h1>

          <p className="mt-2 text-slate-600">
            Discover products selected for your everyday needs.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">

          {/* Category */}
          <select
            value={category}
            onChange={(event) =>
              dispatch(setCategory(event.target.value))
            }
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-blue-500"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "all"
                  ? "All Categories"
                  : item}
              </option>
            ))}
          </select>

          {/* Search */}
          <input
            type="text"
            value={search}
            onChange={(event) =>
              dispatch(setSearch(event.target.value))
            }
            placeholder="Search products..."
            className="rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
          />

          {/* Sorting */}
          <select
            value={sortBy}
            onChange={(event) =>
              dispatch(setSortBy(event.target.value))
            }
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-blue-500"
          >
            <option value="default">
              Sort By
            </option>

            <option value="price-low">
              Price: Low to High
            </option>

            <option value="price-high">
              Price: High to Low
            </option>

            <option value="name">
              Name: A to Z
            </option>

            <option value="rating">
              Highest Rated
            </option>
          </select>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center">
            <p className="text-lg text-slate-500">
              Loading products...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-lg bg-red-50 p-4 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Products */}
        {!loading && !error && (
          <>
            <p className="mb-5 text-sm text-slate-500">
              {filteredProducts.length} products found
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}

            </div>

            {/* No Products */}
            {filteredProducts.length === 0 && (
              <div className="py-20 text-center">

                <h2 className="text-xl font-semibold text-slate-800">
                  No products found
                </h2>

                <p className="mt-2 text-slate-500">
                  Try changing your search or filters.
                </p>

              </div>
            )}
          </>
        )}

      </section>
    </main>
  );
}

export default ProductList;