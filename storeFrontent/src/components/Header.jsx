
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../redux/slice/AuthSlice";
import { getCurrentUser } from "../redux/slice/UserSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  ShoppingBasket,
  UserRound,
  Phone,
  ShieldCheck,
  LogOut,
  Store,
  ShoppingCart,
} from "lucide-react";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, user } = useSelector(
    (state) => state.user
  );

  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/");
    toast.success("Logout Successful");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e5e8dd] bg-[#fffdf7]/95 shadow-sm backdrop-blur-xl">

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <button
          onClick={() => navigate("/home")}
          className="flex shrink-0 items-center gap-3 text-left"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173c2d] text-white shadow-md shadow-emerald-900/20 sm:h-12 sm:w-12">
            <ShoppingBasket size={25} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#173c2d] sm:text-2xl">
              Kirana<span className="text-[#b38b42]">Store</span>
            </h1>

            <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-stone-500 sm:text-[10px]">
              Your Everyday Essentials
            </p>
          </div>
        </button>

        {/* Right Navigation */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Cart Button */}
          <button
            onClick={() => navigate("/home/cart")}
            className="group flex items-center gap-2 rounded-xl border border-[#dce5dc] bg-white px-3 py-2.5 text-sm font-bold text-[#173c2d] transition hover:border-[#315a43] hover:bg-[#f1f5ef] sm:px-4"
          >
            <ShoppingCart
              size={19}
              className="transition group-hover:scale-110"
            />

            <span className="hidden sm:inline">
              My Cart
            </span>
          </button>

          {/* User Profile - Desktop */}
          <div className="hidden items-center gap-3 rounded-xl border border-[#e5e8dd] bg-white px-3 py-2 md:flex">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8efe5] text-[#315a43]">
              <UserRound size={21} />
            </div>

            <div className="min-w-0">
              <p className="max-w-36 truncate text-sm font-bold text-[#173c2d]">
                {loading
                  ? "Loading..."
                  : user?.username || "User"}
              </p>

              <div className="mt-1 flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    user?.status === "ACTIVE"
                      ? "bg-green-500"
                      : "bg-stone-400"
                  }`}
                />

                <span className="text-xs font-medium text-stone-500">
                  {user?.status || "Unknown"}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Avatar */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8efe5] text-[#315a43] md:hidden">
            <UserRound size={21} />
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-[#173c2d] px-3 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#28563e] sm:px-4"
          >
            <LogOut size={17} />
            <span className="hidden sm:inline">
              Logout
            </span>
          </button>

        </div>
      </div>

      {/* User Information Bar */}
      <div className="border-t border-[#edf0e8] bg-[#f5f6ef]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">

          {/* Welcome */}
          <div className="flex items-center gap-2 text-sm text-stone-600">
            <Store size={16} className="shrink-0 text-[#315a43]" />

            <span className="hidden sm:inline">
              Welcome back,
            </span>

            <span className="max-w-40 truncate font-bold text-[#173c2d]">
              {user?.username || "Customer"}
            </span>
          </div>

          {/* User Details */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-stone-500 sm:gap-5">

            <div className="flex items-center gap-1.5">
              <Phone size={14} className="text-[#315a43]" />
              <span>
                {user?.mobile || "Mobile unavailable"}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <ShieldCheck
                size={14}
                className="text-[#315a43]"
              />
              <span>
                {user?.status || "Account status unavailable"}
              </span>
            </div>

          </div>
        </div>
      </div>

    </header>
  );
};

export default Header;
