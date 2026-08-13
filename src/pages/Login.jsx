import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, UserPlus } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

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

  const email = formData.email.trim().toLowerCase();
  const password = formData.password;

  // Basic validation
  if (!email || !password) {
    setError("Please enter your email and password.");
    return;
  }

  if (!email.includes("@")) {
    setError("Please enter a valid email address.");
    return;
  }

  if (password.length < 6) {
    setError("Password must be at least 6 characters.");
    return;
  }

  // Get registered user
  const savedUser = localStorage.getItem("shopzone-user");

  if (!savedUser) {
    setError(
      "No account found. Please create an account first."
    );
    return;
  }

  const user = JSON.parse(savedUser);

  // Check credentials
  if (
    user.email !== email ||
    user.password !== password
  ) {
    setError("Invalid email or password.");
    return;
  }

  // Save logged-in state
  localStorage.setItem(
    "shopzone-auth",
    JSON.stringify({
      isAuthenticated: true,
      email: user.email,
      name: user.name,
    })
  );

  // Login successful
  navigate("/");
};
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-md">

        {/* Header */}
        <div className="mb-8 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
            🛍️
          </div>

          <h1 className="mt-5 text-3xl font-bold text-slate-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-slate-500">
            Login to continue shopping with ShopZone.
          </p>

        </div>

        {/* Login Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <form onSubmit={handleSubmit}>

            {/* Error */}
            {error && (
              <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email Address
              </label>

              <div className="flex items-center rounded-xl border border-slate-300 bg-white px-3 py-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">

                <Mail
                  size={19}
                  className="text-slate-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="ml-3 w-full bg-transparent text-sm text-slate-900 outline-none"
                />

              </div>
            </div>

            {/* Password */}
            <div className="mt-5">

              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div className="flex items-center rounded-xl border border-slate-300 bg-white px-3 py-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">

                <Lock
                  size={19}
                  className="text-slate-400"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="ml-3 w-full bg-transparent text-sm text-slate-900 outline-none"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  className="ml-2 text-slate-400 transition hover:text-slate-700"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            {/* Remember / Forgot */}
            <div className="mt-5 flex items-center justify-between">

              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
                Remember me
              </label>

              <button
                type="button"
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Forgot password?
              </button>

            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99]"
            >
              Login
            </button>

          </form>

          {/* Register */}
          <div className="mt-6 border-t border-slate-200 pt-6 text-center">

            <p className="text-sm text-slate-500">
              Don't have an account?
            </p>

            <Link
              to="/register"
              className="mt-2 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
            >
              <UserPlus size={17} />
              Create an account
            </Link>

          </div>

        </div>

        {/* Back */}
        <div className="mt-6 text-center">

          <Link
            to="/"
            className="text-sm font-medium text-slate-500 hover:text-blue-600"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </main>
  );
}

export default Login;