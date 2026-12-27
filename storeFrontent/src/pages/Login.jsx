
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearAuthError, loginUser } from "../redux/slice/AuthSlice";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    mobile: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      dispatch(clearAuthError());
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.mobile.trim() || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const result = await dispatch(
        loginUser({
          mobile: formData.mobile.trim(),
          password: formData.password,
        })
      );

      if (loginUser.fulfilled.match(result)) {
        toast.success("Welcome back!");
        navigate("/home", { replace: true });
      } else {
        toast.error(
          result.payload || "Login failed. Please try again."
        );
      }
    } catch (err) {
      toast.error(err?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f6ef] flex items-center justify-center px-4 py-8 sm:px-6">

      <div className="w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-[0_15px_60px_rgba(31,55,37,0.10)] grid lg:grid-cols-2">

        {/* LEFT SECTION */}
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#173f2b] p-12 xl:p-16 text-white">

          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[45px] border-white/5" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full border-[55px] border-white/5" />

          <div className="relative z-10">

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e7c77b] text-2xl">
                🛒
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-wide">
                  Kirana Store
                </h1>
                <p className="text-xs tracking-[3px] text-green-200">
                  YOUR DAILY ESSENTIALS
                </p>
              </div>
            </div>

            <div className="mt-24">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[4px] text-[#e7c77b]">
                Welcome to your store
              </p>

              <h2 className="max-w-md text-5xl font-bold leading-[1.2]">
                Everyday Needs,
                <span className="block text-[#e7c77b]">
                  Everyday Trust.
                </span>
              </h2>

              <p className="mt-7 max-w-md text-lg leading-8 text-green-100/80">
                Your trusted neighbourhood store is just a login away.
                Explore quality products and everyday essentials
                with ease.
              </p>
            </div>

          </div>

          <div className="relative z-10 mt-16 border-t border-white/15 pt-7">
            <p className="text-sm text-green-100/70">
              Quality products. Honest prices. Trusted service.
            </p>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20">

          <div className="w-full max-w-md">

            {/* MOBILE BRAND */}
            <div className="mb-10 flex items-center gap-3 lg:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#173f2b] text-2xl">
                🛒
              </div>

              <div>
                <h1 className="text-xl font-bold text-[#173f2b]">
                  Kirana Store
                </h1>
                <p className="text-xs tracking-widest text-gray-500">
                  YOUR DAILY ESSENTIALS
                </p>
              </div>
            </div>

            {/* HEADING */}
            <div className="mb-9">
              <div className="mb-4 inline-flex items-center rounded-full bg-[#eaf2eb] px-4 py-2 text-sm font-semibold text-[#24563a]">
                Welcome Back
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#1d3326] sm:text-4xl">
                Sign in to your account
              </h2>

              <p className="mt-3 text-base leading-7 text-gray-500">
                Enter your mobile number and password to continue.
              </p>
            </div>

            {/* LOGIN FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* MOBILE */}
              <div>
                <label
                  htmlFor="mobile"
                  className="mb-2 block text-base font-semibold text-[#263b2d]"
                >
                  Mobile Number
                </label>

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <rect x="6" y="2" width="12" height="20" rx="2" />
                      <path d="M11 18h2" />
                    </svg>
                  </span>

                  <input
                    type="tel"
                    name="mobile"
                    id="mobile"
                    placeholder="Enter your mobile number"
                    value={formData.mobile}
                    onChange={handleChange}
                    autoComplete="tel"
                    maxLength={10}
                    required
                    className="h-14 w-full rounded-xl border border-gray-300 bg-[#fcfcfa] pl-12 pr-4 text-base text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#24563a] focus:ring-4 focus:ring-[#24563a]/10"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-base font-semibold text-[#263b2d]"
                  >
                    Password
                  </label>
                </div>

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V7a4 4 0 1 1 8 0v3" />
                    </svg>
                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                    className="h-14 w-full rounded-xl border border-gray-300 bg-[#fcfcfa] pl-12 pr-14 text-base text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#24563a] focus:ring-4 focus:ring-[#24563a]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center px-4 text-sm font-semibold text-[#24563a] hover:text-[#173f2b]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {error}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#24563a] px-6 text-base font-bold text-white shadow-lg shadow-[#24563a]/15 transition hover:-translate-y-0.5 hover:bg-[#173f2b] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In
                    <span className="text-xl">→</span>
                  </>
                )}
              </button>

            </form>

            {/* REGISTER */}
            <div className="mt-8 border-t border-gray-200 pt-7 text-center">
              <p className="text-base text-gray-600">
                Don't have an account?
                <Link
                  to="/register"
                  className="ml-2 font-bold text-[#24563a] underline-offset-4 hover:underline"
                >
                  Create Account
                </Link>
              </p>
            </div>

            {/* FOOTER */}
            <p className="mt-8 text-center text-sm text-gray-400">
              © {new Date().getFullYear()} Kirana Store. All rights reserved.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;