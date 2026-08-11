import { Link } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
} from "lucide-react";
import { useSelector } from "react-redux";

function Header() {
  // Get cart items from Redux
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Calculate total quantity
  const cartCount = cartItems.length;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-blue-600"
        >
          <span className="text-2xl">🛍️</span>
          <span>ShopZone</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 md:flex">

          <Link
            to="/"
            className="font-medium text-slate-700 transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            to="/products"
            className="font-medium text-slate-700 transition hover:text-blue-600"
          >
            Products
          </Link>

          <Link
            to="/products"
            className="font-medium text-slate-700 transition hover:text-blue-600"
          >
            Categories
          </Link>

        </nav>

        {/* Search */}
        <div className="mx-6 hidden max-w-sm flex-1 lg:flex">

          <div className="flex w-full items-center rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">

            <Search
              size={19}
              className="text-slate-400"
            />

            <input
              type="text"
              placeholder="Search products..."
              className="ml-2 w-full bg-transparent text-sm outline-none"
            />

          </div>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">

          {/* Wishlist */}
          <button
            type="button"
            className="hidden rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-red-500 sm:block"
            aria-label="Wishlist"
          >
            <Heart size={21} />
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-blue-600"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={21} />

            {/* Dynamic cart count */}
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}

          </Link>

          {/* User */}
          <Link
            to="/login"
            className="hidden rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-blue-600 sm:block"
            aria-label="Account"
          >
            <User size={21} />
          </Link>

          {/* Mobile Menu */}
          <button
            type="button"
            className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 md:hidden"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

        </div>

      </div>

    </header>
  );
}

export default Header;