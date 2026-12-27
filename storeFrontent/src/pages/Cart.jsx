
import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  ShoppingCart,
  ShoppingBag,
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  Package,
  RefreshCw,
  AlertCircle,
  ShieldCheck,
  Store,
} from "lucide-react";

import {
  getCart,
  removeFromCart,
  updateCartItem,
} from "../redux/slice/CartSlice";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error, cart } = useSelector(
    (state) => state.cart
  );

  useEffect(() => {
    dispatch(getCart());
  }, [dispatch]);

  // Calculate total amount
  const totalAmount = useMemo(() => {
    if (!Array.isArray(cart)) return 0;

    return cart.reduce(
      (total, item) => total + Number(item.subtotal || 0),
      0
    );
  }, [cart]);

  // Calculate total quantity
  const totalItems = useMemo(() => {
    if (!Array.isArray(cart)) return 0;

    return cart.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0
    );
  }, [cart]);

  // Refresh cart
  const handleRefresh = () => {
    dispatch(getCart());
  };

  // Update product quantity
  const handleQuantityChange = async (product, change) => {
    const newQuantity = Number(product.quantity) + change;

    if (newQuantity < 1) return;

    const result = await dispatch(
      updateCartItem({
        productId: product.productId,
        quantity: newQuantity,
      })
    );

    if (updateCartItem.fulfilled.match(result)) {
      dispatch(getCart());
    }
  };

  // Remove product from cart
  const handleRemove = async (productId) => {
    const result = await dispatch(removeFromCart(productId));

    if (removeFromCart.fulfilled.match(result)) {
      dispatch(getCart());
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#263b30]">

      {/* Header */}
      <section className="bg-[#173c2d] px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-6xl">

          <button
            onClick={() => navigate("/")}
            className="mb-6 flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-[#e3c982]"
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </button>

          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e3c982]">
                Your selection
              </p>

              <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Shopping Cart
              </h1>

              <p className="mt-2 text-sm text-white/65">
                Review your selected products and quantities.
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#e3c982]">
              <ShoppingCart size={30} />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#dce5dc] border-t-[#315a43]" />

            <p className="mt-4 text-sm text-gray-500">
              Loading your cart...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <AlertCircle
              size={35}
              className="mx-auto text-red-500"
            />

            <h2 className="mt-4 text-xl font-bold text-red-700">
              Unable to load your cart
            </h2>

            <p className="mt-2 text-sm text-red-600">
              {typeof error === "string"
                ? error
                : "Something went wrong. Please try again."}
            </p>

            <button
              onClick={handleRefresh}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty Cart */}
        {!loading && !error && (!cart || cart.length === 0) && (
          <div className="rounded-3xl border border-[#e9e7df] bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#f1f3eb]">
              <ShoppingBag
                size={42}
                className="text-[#315a43]"
              />
            </div>

            <h2 className="mt-7 text-2xl font-bold text-[#173c2d]">
              Your cart is empty
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
              Looks like you haven't added any products yet.
              Explore our store and find something you need.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#173c2d] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#28563e]"
            >
              <Store size={18} />
              Explore Products
            </button>
          </div>
        )}

        {/* Cart Content */}
        {!loading && !error && cart?.length > 0 && (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_340px]">

            {/* Cart Products */}
            <section>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#173c2d]">
                    Cart Items
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {cart.length} different products
                  </p>
                </div>

                <button
                  onClick={handleRefresh}
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                >
                  <RefreshCw size={14} />
                  Refresh
                </button>
              </div>

              <div className="space-y-4">
                {cart.map((product) => (
                  <article
                    key={product.productId}
                    className="rounded-2xl border border-[#e9e7df] bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                      {/* Product Icon */}
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#f1f3eb]">
                        <Package
                          size={32}
                          strokeWidth={1.5}
                          className="text-[#315a43]"
                        />
                      </div>

                      {/* Product Information */}
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-bold text-[#173c2d]">
                          {product.productName}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          ₹{Number(product.price).toFixed(2)} per unit
                        </p>

                        <p className="mt-3 text-xs text-gray-400">
                          Product ID: {product.productId}
                        </p>
                      </div>

                      {/* Quantity and Price */}
                      <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">

                        <div>
                          <p className="mb-2 text-xs font-semibold text-gray-500">
                            Quantity
                          </p>

                          <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-1.5">

                            {/* Decrease Quantity */}
                            <button
                              onClick={() =>
                                handleQuantityChange(product, -1)
                              }
                              disabled={Number(product.quantity) <= 1}
                              title="Decrease quantity"
                              className="rounded-lg bg-gray-100 p-2 text-gray-700 transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Minus size={15} />
                            </button>

                            {/* Current Quantity */}
                            <span className="min-w-5 text-center text-sm font-bold">
                              {product.quantity}
                            </span>

                            {/* Increase Quantity */}
                            <button
                              onClick={() =>
                                handleQuantityChange(product, 1)
                              }
                              title="Increase quantity"
                              className="rounded-lg bg-gray-100 p-2 text-gray-700 transition hover:bg-gray-200"
                            >
                              <Plus size={15} />
                            </button>
                          </div>
                        </div>

                        {/* Remove Product */}
                        <button
                          onClick={() => handleRemove(product.productId)}
                          className="flex items-center gap-1 text-sm font-semibold text-red-500 transition hover:text-red-700"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>

                        {/* Subtotal */}
                        <div className="text-right">
                          <p className="text-xs text-gray-400">
                            Subtotal
                          </p>

                          <p className="mt-1 text-lg font-bold text-[#173c2d]">
                            ₹{Number(product.subtotal).toFixed(2)}
                          </p>
                        </div>

                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <button
                onClick={() => navigate("/")}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#315a43] transition hover:text-[#a18442]"
              >
                <ArrowLeft size={17} />
                Add more products
              </button>
            </section>

            {/* Order Summary */}
            <aside className="lg:sticky lg:top-6">
              <div className="overflow-hidden rounded-2xl border border-[#e9e7df] bg-white shadow-sm">

                <div className="bg-[#173c2d] px-6 py-5">
                  <h2 className="text-lg font-bold text-white">
                    Cart Summary
                  </h2>

                  <p className="mt-1 text-xs text-white/60">
                    Your selected products
                  </p>
                </div>

                <div className="p-6">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Different products</span>

                    <span className="font-semibold text-gray-800">
                      {cart.length}
                    </span>
                  </div>

                  <div className="mt-4 flex justify-between text-sm text-gray-500">
                    <span>Total quantity</span>

                    <span className="font-semibold text-gray-800">
                      {totalItems}
                    </span>
                  </div>

                  <div className="my-5 border-t border-dashed border-gray-200" />

                  <div className="flex justify-between">
                    <span className="font-bold text-[#173c2d]">
                      Total Amount
                    </span>

                    <span className="text-2xl font-bold text-[#173c2d]">
                      ₹{totalAmount.toFixed(2)}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-5 text-gray-400">
                    Final amount and product availability will be
                    confirmed by the store.
                  </p>

                  <button
                    disabled
                    title="Enquiry checkout will be connected next"
                    className="mt-7 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-gray-300 py-3.5 text-sm font-bold text-white"
                  >
                    <ShoppingBag size={18} />
                    Send Enquiry
                  </button>

                  <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#f1f5ef] p-4">
                    <ShieldCheck
                      size={20}
                      className="shrink-0 text-[#315a43]"
                    />

                    <p className="text-xs leading-5 text-gray-600">
                      No online payment required. Contact the store
                      to confirm your enquiry and order.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

      </main>
    </div>
  );
};

export default Cart;
