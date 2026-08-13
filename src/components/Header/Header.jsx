import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
  LogOut,
} from "lucide-react";

import { useSelector } from "react-redux";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const [searchParams] = useSearchParams();

  const [searchValue, setSearchValue] = useState(
    searchParams.get("search") || ""
  );

  // Authentication
  const [authUser, setAuthUser] = useState(null);

  // Load / refresh authentication state
  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem(
        "shopzone-auth"
      );

      if (!savedAuth) {
        setAuthUser(null);
        return;
      }

      const user = JSON.parse(savedAuth);

      if (
        user &&
        user.isAuthenticated === true
      ) {
        setAuthUser(user);
      } else {
        setAuthUser(null);
      }
    } catch (error) {
      console.error(
        "Failed to load authentication:",
        error
      );

      setAuthUser(null);
    }
  }, [location.pathname]);

  // Sync search input with URL
  useEffect(() => {
    setSearchValue(
      searchParams.get("search") || ""
    );
  }, [searchParams]);

  // Cart
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Wishlist
  const wishlistItems = useSelector(
    (state) => state.wishlist?.items || []
  );

  // Total cart quantity
  const cartCount = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  // Search
  const handleSearch = (event) => {
    const value = event.target.value;

    setSearchValue(value);

    const trimmedValue = value.trim();

    if (trimmedValue) {
      navigate(
        `/products?search=${encodeURIComponent(
          trimmedValue
        )}`
      );
    } else {
      navigate("/products");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem(
      "shopzone-auth"
    );

    setAuthUser(null);

    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-blue-600"
        >
          <span className="text-2xl">
            🛍️
          </span>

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
              value={searchValue}
              onChange={handleSearch}
              placeholder="Search products..."
              className="ml-2 w-full bg-transparent text-sm outline-none"
            />

          </div>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative hidden rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-red-500 sm:block"
            aria-label="Wishlist"
          >
            <Heart size={21} />

            {wishlistItems.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-blue-600"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={21} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User / Authentication */}
          {authUser ? (
            <div className="hidden items-center gap-2 sm:flex">

              {/* User */}
              <div className="flex items-center gap-2 rounded-lg px-2 py-2 text-slate-700">

                <User
                  size={20}
                  className="text-blue-600"
                />

                <span className="max-w-28 truncate text-sm font-semibold">
                  {authUser.name || "User"}
                </span>

              </div>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50 hover:text-red-600"
              >
                <LogOut size={18} />
                Logout
              </button>

            </div>
          ) : (
            <Link
              to="/login"
              className="hidden items-center gap-2 rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-blue-600 sm:flex"
              aria-label="Login"
            >
              <User size={21} />

              <span className="text-sm font-medium">
                Login
              </span>
            </Link>
          )}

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