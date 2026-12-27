
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from "../redux/slice/ProductSlice";
import {
  Search,
  ShoppingBasket,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Package,
  SlidersHorizontal,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { addToCart } from "../redux/slice/CartSlice";

const Home = () => {
  const dispatch = useDispatch();

  const { loading, error, products } = useSelector(
    (state) => state.product
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [activeProductId, setActiveProductId] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  // Product availability
  const isAvailable = (product) =>
    product.available ?? product.isAvailable ?? false;

  // Product ID
  const getProductId = (product) =>
    product.id ?? product._id;

  // Format category name
  const formatCategory = (category) =>
    String(category)
      .replaceAll("_", " ")
      .replaceAll("-", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());

  // Get unique categories
  const categories = useMemo(() => {
    if (!Array.isArray(products)) return [];

    return [
      ...new Set(
        products.map((product) => product.type || "OTHER")
      ),
    ];
  }, [products]);

  // Search and filter products
  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products)) return [];

    return products.filter((product) => {
      const matchesName = product.name
        ?.toLowerCase()
        .includes(searchTerm.trim().toLowerCase());

      const category = product.type || "OTHER";

      const matchesCategory =
        selectedCategory === "ALL" ||
        category === selectedCategory;

      return matchesName && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  // Group filtered products by category
  const groupedProducts = useMemo(() => {
    return filteredProducts.reduce((acc, product) => {
      const category = product.type || "OTHER";

      if (!acc[category]) {
        acc[category] = [];
      }

      acc[category].push(product);

      return acc;
    }, {});
  }, [filteredProducts]);

  const selectedProduct = products?.find(
    (product) => getProductId(product) === activeProductId
  );

  const availableQuantity = selectedProduct
    ? Number(selectedProduct.totalQuantity ?? 0)
    : 0;

  const handleOpenForm = (product) => {
    setActiveProductId(getProductId(product));
    setQuantity(1);
  };

  const handleCloseForm = () => {
    setActiveProductId(null);
    setQuantity(1);
  };

  const handleQuantityChange = (value) => {
    const newQuantity = Number(value);

    if (!Number.isFinite(newQuantity)) return;

    setQuantity(
      Math.min(
        availableQuantity,
        Math.max(1, Math.floor(newQuantity))
      )
    );
  };

  const handleBuy = (e) => {
    e.preventDefault();

    if (!selectedProduct || quantity < 1) return;

    console.log("Order submitted:", {
      product: selectedProduct,
      quantity,
      totalPrice: selectedProduct.price * quantity,
    });

    handleCloseForm();
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("ALL");
  };
  
  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#263b30]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#173c2d]">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#d6b76c]/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e7d29a]">
              <ShoppingBasket size={15} />
              Your neighbourhood store
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Everything you need,
              <span className="block text-[#e3c982]">
                all in one place.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
              Explore everyday essentials, groceries and household
              products at your trusted local store.
            </p>

            <a
              href="#products"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#e3c982] px-6 py-3.5 text-sm font-bold text-[#173c2d] transition hover:bg-white"
            >
              Explore Products
              <ShoppingCart size={18} />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/15 pt-7">
            <div>
              <p className="text-2xl font-bold text-white">
                {products?.length ?? 0}+
              </p>
              <p className="mt-1 text-xs text-white/60">
                Products available
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">
                {categories.length}
              </p>
              <p className="mt-1 text-xs text-white/60">
                Product categories
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">
                Local
              </p>
              <p className="mt-1 text-xs text-white/60">
                Trusted store
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section
        id="products"
        className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20"
      >
        {/* Section Heading */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a18442]">
            Our collection
          </p>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-[#173c2d] sm:text-4xl">
                Explore our products
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Find your everyday essentials with ease.
              </p>
            </div>

            <span className="rounded-full bg-[#e9eee8] px-4 py-2 text-sm font-semibold text-[#315a43]">
              {filteredProducts.length} Products
            </span>
          </div>
        </div>

        {/* Search and Category Filters */}
        <div className="mb-10 rounded-2xl border border-[#e9e7df] bg-white p-4 shadow-sm sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_260px]">

            {/* Search */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Find a product
              </label>

              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by product name..."
                  className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] py-3.5 pl-12 pr-11 text-sm outline-none transition focus:border-[#315a43] focus:ring-2 focus:ring-[#315a43]/10"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    aria-label="Clear search"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Select category
              </label>

              <div className="relative">
                <SlidersHorizontal
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <select
                  value={selectedCategory}
                  onChange={(e) =>
                    setSelectedCategory(e.target.value)
                  }
                  className="w-full appearance-none rounded-xl border border-gray-200 bg-[#fafaf8] py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#315a43] focus:ring-2 focus:ring-[#315a43]/10"
                >
                  <option value="ALL">All Categories</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {formatCategory(category)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {(searchTerm || selectedCategory !== "ALL") && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
              <p className="text-xs text-gray-500">
                Showing filtered results
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-2 text-xs font-bold text-[#315a43] hover:text-[#a18442]"
              >
                <RefreshCw size={14} />
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#dce5dc] border-t-[#315a43]" />
            <p className="mt-4 text-sm text-gray-500">
              Loading products...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <AlertCircle className="mx-auto text-red-500" size={30} />
            <p className="mt-3 font-semibold text-red-700">
              Unable to load products
            </p>
            <p className="mt-1 text-sm text-red-600">
              {typeof error === "string"
                ? error
                : "Something went wrong. Please try again."}
            </p>

            <button
              onClick={() => dispatch(getAllProducts())}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty Search Result */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
            <Package
              size={45}
              className="mx-auto text-gray-300"
            />

            <h3 className="mt-5 text-xl font-bold text-[#173c2d]">
              No products found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another product name or select a different category.
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 rounded-xl bg-[#173c2d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#28563e]"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Product Groups */}
        {!loading && !error && (
          <div className="space-y-12">
            {Object.entries(groupedProducts).map(
              ([category, categoryProducts]) => (
                <section key={category}>
                  <div className="mb-5 flex items-center justify-between border-b border-[#e5e3d9] pb-3">
                    <div>
                      <h3 className="text-xl font-bold text-[#173c2d]">
                        {formatCategory(category)}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {categoryProducts.length} products
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {categoryProducts.map((product) => {
                      const available = isAvailable(product);
                      const stock = Number(
                        product.totalQuantity ?? 0
                      );

                      return (
                        <article
                          key={getProductId(product)}
                          className="group overflow-hidden rounded-2xl border border-[#e9e7df] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c8d5c8] hover:shadow-xl"
                        >
                          {/* Product Visual */}
                          <div className="relative flex h-44 items-center justify-center bg-[#f1f3eb]">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm transition group-hover:scale-110">
                              <ShoppingBasket
                                size={36}
                                strokeWidth={1.4}
                                className="text-[#315a43]"
                              />
                            </div>

                            <span
                              className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide ${
                                available
                                  ? "bg-[#e1eee2] text-[#27623a]"
                                  : "bg-red-100 text-red-600"
                              }`}
                            >
                              {available ? "In Stock" : "Out of Stock"}
                            </span>
                          </div>

                          {/* Product Details */}
                          <div className="p-5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#a18442]">
                              {formatCategory(category)}
                            </p>

                            <h4 className="mt-2 min-h-12 text-lg font-bold text-[#243b2d]">
                              {product.name}
                            </h4>

                            <div className="mt-4 flex items-center justify-between">
                              <div>
                                <p className="text-[10px] text-gray-400">
                                  Price
                                </p>
                                <p className="mt-1 text-xl font-bold text-[#173c2d]">
                                  ₹{Number(product.price).toFixed(2)}
                                </p>
                              </div>

                              <div className="text-right">
                                <p className="text-[10px] text-gray-400">
                                  Available quantity
                                </p>
                                <p className="mt-1 text-sm font-semibold text-gray-700">
                                  {stock}
                                </p>
                              </div>
                            </div>

                            <button
                              disabled={!available || stock < 1}
                              onClick={() => handleOpenForm(product)}
                              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#173c2d] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#28563e] disabled:cursor-not-allowed disabled:bg-gray-300"
                            >
                              <ShoppingCart size={17} />
                              {available && stock > 0
                                ? "Buy / Add"
                                : "Unavailable"}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              )
            )}
          </div>
        )}
      </section>

      {/* Buy Form Modal */}
      {activeProductId && selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onClick={handleCloseForm}
        >
          <div
            className="my-auto w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between bg-[#173c2d] px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#e3c982]">
                  Product selection
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  Buy Product
                </h3>
              </div>

              <button
                type="button"
                onClick={handleCloseForm}
                className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleBuy} className="p-6">
              <div className="rounded-xl bg-[#f4f5ef] p-4">
                <p className="text-xs text-gray-500">
                  Selected product
                </p>

                <h4 className="mt-1 text-lg font-bold text-[#173c2d]">
                  {selectedProduct.name}
                </h4>

                <p className="mt-1 text-sm text-gray-500">
                  ₹{Number(selectedProduct.price).toFixed(2)} per unit
                </p>
              </div>

              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-700">
                    Select quantity
                  </label>

                  <span className="text-xs text-gray-500">
                    Stock: {availableQuantity}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-gray-200 p-2">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() =>
                      handleQuantityChange(quantity - 1)
                    }
                    className="rounded-lg bg-gray-100 p-2.5 text-gray-700 hover:bg-gray-200 disabled:opacity-40"
                  >
                    <Minus size={17} />
                  </button>

                  <input
                    type="number"
                    min="1"
                    max={availableQuantity}
                    value={quantity}
                    onChange={(e) =>
                      handleQuantityChange(e.target.value)
                    }
                    className="w-24 bg-transparent text-center text-lg font-bold outline-none"
                  />

                  <button
                    type="button"
                    disabled={quantity >= availableQuantity}
                    onClick={() =>
                      handleQuantityChange(quantity + 1)
                    }
                    className="rounded-lg bg-gray-100 p-2.5 text-gray-700 hover:bg-gray-200 disabled:opacity-40"
                  >
                    <Plus size={17} />
                  </button>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#e4e9df] bg-[#f7f8f3] p-4">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Price per unit</span>
                  <span>
                    ₹{Number(selectedProduct.price).toFixed(2)}
                  </span>
                </div>

                <div className="mt-2 flex justify-between text-sm text-gray-500">
                  <span>Quantity</span>
                  <span>{quantity}</span>
                </div>

                <div className="my-3 border-t border-dashed border-gray-300" />

                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#173c2d]">
                    Total Amount
                  </span>

                  <span className="text-2xl font-bold text-[#173c2d]">
                    ₹
                    {(
                      Number(selectedProduct.price) * quantity
                    ).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => dispatch(addToCart({
                  productId: selectedProduct.id, 
                  quantity: quantity,
                }
                ))}
                type="submit"
                disabled={
                  !isAvailable(selectedProduct) ||
                  quantity < 1 ||
                  quantity > availableQuantity
                }
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#173c2d] py-3.5 text-sm font-bold text-white transition hover:bg-[#28563e] disabled:bg-gray-300"
              >
                <CheckCircle2 size={18} />
                Confirm
              </button>

              <button
                type="button"
                onClick={handleCloseForm}
                className="mt-3 w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
