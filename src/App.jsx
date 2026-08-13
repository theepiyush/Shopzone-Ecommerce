import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

import Header from "./components/Header/Header";
import ProductList from "./pages/ProductList";
import CartPage from "./pages/CartPage";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Wishlist from "./pages/Wishlist";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
function Home() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">

          <div className="max-w-3xl">

            <p className="mb-4 font-semibold uppercase tracking-widest text-blue-200">
              Welcome to ShopZone
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Everything you need,
              <span className="block text-blue-200">
                all in one place.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
              Discover quality products at great prices with a
              seamless and modern shopping experience.
            </p>

            <div className="mt-8">
              <Link
                to="/products"
                className="inline-flex items-center rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Shop Now →
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 text-3xl">
              🚚
            </div>

            <h2 className="text-lg font-bold text-slate-900">
              Fast Delivery
            </h2>

            <p className="mt-2 text-slate-600">
              Get your favorite products delivered quickly
              and safely.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 text-3xl">
              🔒
            </div>

            <h2 className="text-lg font-bold text-slate-900">
              Secure Shopping
            </h2>

            <p className="mt-2 text-slate-600">
              Your shopping experience is designed with
              security in mind.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 text-3xl">
              ⭐
            </div>

            <h2 className="text-lg font-bold text-slate-900">
              Quality Products
            </h2>

            <p className="mt-2 text-slate-600">
              Explore products with ratings and customer
              reviews.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Products */}
        <Route
          path="/products"
          element={<ProductList />}
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={<CartPage />}
        />
        <Route
  path="/register"
  element={<Register />}
/>
        <Route
  path="/wishlist"
  element={<Wishlist />}
/>
<Route
  path="/products/:id"
  element={<ProductDetail />}
/>
        <Route
         path="/checkout"
         element={<Checkout />}
/>
<Route
  path="/order-success"
  element={<OrderSuccess />}
/>
        {/* Temporary Login */}
        {/* Login */}
<Route
  path="/login"
  element={<Login />}
/>

        {/* Invalid URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;