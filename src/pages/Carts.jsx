
import { useEffect, useMemo, useState } from "react";
import {
  ShoppingCart,
  ShoppingBag,
  CircleDollarSign,
  Users,
  Search,
  Eye,
  Trash2,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const initialCarts = [
  {
    id: "#CART-1024",
    customer: "Ahmed Mohamed",
    email: "ahmed@gmail.com",
    initials: "AM",
    products: 4,
    total: 1250,
    status: "Active",
    date: "Dec 02, 2026",
  },
  {
    id: "#CART-1025",
    customer: "Sara Ali",
    email: "sara@gmail.com",
    initials: "SA",
    products: 2,
    total: 850,
    status: "Abandoned",
    date: "Dec 01, 2026",
  },
  {
    id: "#CART-1026",
    customer: "Omar Hassan",
    email: "omar@gmail.com",
    initials: "OH",
    products: 5,
    total: 2100,
    status: "Completed",
    date: "Nov 30, 2026",
  },
  {
    id: "#CART-1027",
    customer: "Mariam Adel",
    email: "mariam@gmail.com",
    initials: "MA",
    products: 3,
    total: 1750,
    status: "Active",
    date: "Nov 29, 2026",
  },
  {
    id: "#CART-1028",
    customer: "Youssef Samir",
    email: "youssef@gmail.com",
    initials: "YS",
    products: 1,
    total: 450,
    status: "Abandoned",
    date: "Nov 28, 2026",
  },
];

const stats = [
  {
    title: "Total Carts",
    value: "1,284",
    change: "+12.5%",
    positive: true,
    icon: ShoppingCart,
    color:
      "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  },
  {
    title: "Active Carts",
    value: "856",
    change: "+8.2%",
    positive: true,
    icon: ShoppingBag,
    color:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  },
  {
    title: "Abandoned Carts",
    value: "328",
    change: "-3.4%",
    positive: true,
    icon: Users,
    color:
      "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
  },
  {
    title: "Cart Revenue",
    value: "$24,580",
    change: "+15.8%",
    positive: true,
    icon: CircleDollarSign,
    color:
      "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  },
];

// Skeleton Loading Component
function CartsSkeleton() {
  return (
    <div className="min-h-screen animate-pulse bg-gray-50 p-4 transition-colors duration-300 dark:bg-gray-950 md:p-6 lg:p-8">
      {/* Header Skeleton */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-3">
          <div className="h-7 w-48 rounded-lg bg-gray-200 dark:bg-gray-800" />
          <div className="h-4 w-72 max-w-full rounded-lg bg-gray-200 dark:bg-gray-800" />
        </div>

        <div className="h-10 w-28 rounded-lg bg-gray-200 dark:bg-gray-800" />
      </div>

      {/* Statistics Skeleton */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="flex items-center justify-between">
              <div className="h-12 w-12 rounded-xl bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-14 rounded bg-gray-200 dark:bg-gray-800" />
            </div>

            <div className="mt-5 h-4 w-28 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="mt-2 h-7 w-24 rounded bg-gray-200 dark:bg-gray-800" />
          </div>
        ))}
      </div>

      {/* Table Skeleton */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 dark:border-gray-800 md:flex-row md:items-center">
          <div className="space-y-3">
            <div className="h-5 w-40 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-4 w-56 rounded bg-gray-200 dark:bg-gray-800" />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="h-10 w-full rounded-lg bg-gray-200 dark:bg-gray-800 sm:w-64" />
            <div className="h-10 w-full rounded-lg bg-gray-200 dark:bg-gray-800 sm:w-32" />
          </div>
        </div>

        {/* Table Header */}
        <div className="hidden grid-cols-7 gap-4 bg-gray-50 px-6 py-5 dark:bg-gray-800 lg:grid">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="h-3 rounded bg-gray-200 dark:bg-gray-700"
            />
          ))}
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-2 items-center gap-4 px-6 py-5 sm:grid-cols-3 lg:grid-cols-7"
            >
              <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-800" />

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 rounded-full bg-gray-200 dark:bg-gray-800" />
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded bg-gray-200 dark:bg-gray-800" />
                  <div className="h-3 w-28 rounded bg-gray-200 dark:bg-gray-800" />
                </div>
              </div>

              <div className="h-4 w-16 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="hidden h-4 w-20 rounded bg-gray-200 dark:bg-gray-800 sm:block" />
              <div className="hidden h-4 w-24 rounded bg-gray-200 dark:bg-gray-800 lg:block" />
              <div className="h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-800" />

              <div className="flex justify-end gap-2">
                <div className="h-8 w-8 rounded-lg bg-gray-200 dark:bg-gray-800" />
                <div className="h-8 w-8 rounded-lg bg-gray-200 dark:bg-gray-800" />
                <div className="h-8 w-8 rounded-lg bg-gray-200 dark:bg-gray-800" />
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Skeleton */}
        <div className="flex justify-between border-t border-gray-100 px-5 py-4 dark:border-gray-800">
          <div className="h-4 w-36 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="h-9 w-24 rounded-lg bg-gray-200 dark:bg-gray-800" />
        </div>
      </div>
    </div>
  );
}

function Carts() {
  const [carts, setCarts] = useState(initialCarts);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedCart, setSelectedCart] = useState(null);
  const [cartToDelete, setCartToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Loading before showing the page
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredCarts = useMemo(() => {
    return carts.filter((cart) => {
      const matchesSearch =
        cart.customer.toLowerCase().includes(search.toLowerCase()) ||
        cart.id.toLowerCase().includes(search.toLowerCase()) ||
        cart.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = status === "All" || cart.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [carts, search, status]);

  // Confirm Delete
  const confirmDeleteCart = () => {
    if (!cartToDelete) return;

    setCarts((prev) =>
      prev.filter((cart) => cart.id !== cartToDelete.id)
    );

    setCartToDelete(null);
  };

  // Cancel Delete
  const cancelDeleteCart = () => {
    setCartToDelete(null);
  };

  // Show Loading
  if (isLoading) {
    return <CartsSkeleton />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-gray-100 md:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Shopping Carts
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage and monitor your customers' shopping carts.
          </p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800">
            <Filter size={17} />
            Filters
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {stat.positive ? (
                    <ArrowUpRight size={15} />
                  ) : (
                    <ArrowDownRight size={15} />
                  )}
                  {stat.change}
                </span>
              </div>

              <p className="mt-5 text-sm text-gray-500 dark:text-gray-400">
                {stat.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900">

        {/* Table Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 dark:border-gray-800 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              All Shopping Carts
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Track your customers' shopping activity.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Search */}
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search carts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 sm:w-64"
              />
            </div>

            {/* Status Filter */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Abandoned">Abandoned</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 dark:bg-gray-800 dark:text-gray-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Cart ID</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Products</th>
                <th className="px-6 py-4 font-semibold">Total Value</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filteredCarts.map((cart) => (
                <tr
                  key={cart.id}
                  className="transition hover:bg-gray-50 dark:hover:bg-gray-800/60"
                >
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-blue-600 dark:text-blue-400">
                    {cart.id}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                        {cart.initials}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {cart.customer}
                        </p>

                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {cart.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                    {cart.products} Items
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                    ${cart.total.toLocaleString()}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {cart.date}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        cart.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                          : cart.status === "Abandoned"
                            ? "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400"
                            : "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                      }`}
                    >
                      {cart.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {/* View */}
                      <button
                        onClick={() => setSelectedCart(cart)}
                        title="View Cart"
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600 dark:text-gray-400 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
                      >
                        <Eye size={17} />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => setCartToDelete(cart)}
                        title="Delete Cart"
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600 dark:text-gray-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                      >
                        <Trash2 size={17} />
                      </button>

                      {/* More Options */}
                      <button
                        title="More options"
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                      >
                        <MoreHorizontal size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredCarts.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                  >
                    No shopping carts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-4 border-t border-gray-100 px-5 py-4 dark:border-gray-800 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredCarts.length} of {carts.length} carts
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled
              className="rounded-lg border border-gray-200 p-2 text-gray-400 transition disabled:opacity-50 dark:border-gray-700 dark:text-gray-600"
            >
              <ChevronLeft size={17} />
            </button>

            <button className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white">
              1
            </button>

            <button
              disabled
              className="rounded-lg border border-gray-200 p-2 text-gray-400 transition dark:border-gray-700 dark:text-gray-600"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Cart Details Modal */}
      {selectedCart && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCart(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 text-gray-900 shadow-xl transition-colors dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Cart Details
              </h2>

              <button
                onClick={() => setSelectedCart(null)}
                className="text-gray-500 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm text-gray-700 dark:text-gray-300">
              <p>
                <strong className="text-gray-900 dark:text-white">
                  Cart ID:
                </strong>{" "}
                {selectedCart.id}
              </p>

              <p>
                <strong className="text-gray-900 dark:text-white">
                  Customer:
                </strong>{" "}
                {selectedCart.customer}
              </p>

              <p>
                <strong className="text-gray-900 dark:text-white">
                  Email:
                </strong>{" "}
                {selectedCart.email}
              </p>

              <p>
                <strong className="text-gray-900 dark:text-white">
                  Products:
                </strong>{" "}
                {selectedCart.products}
              </p>

              <p>
                <strong className="text-gray-900 dark:text-white">
                  Total:
                </strong>{" "}
                ${selectedCart.total.toLocaleString()}
              </p>

              <p>
                <strong className="text-gray-900 dark:text-white">
                  Status:
                </strong>{" "}
                {selectedCart.status}
              </p>

              <p>
                <strong className="text-gray-900 dark:text-white">
                  Date:
                </strong>{" "}
                {selectedCart.date}
              </p>
            </div>

            <button
              onClick={() => setSelectedCart(null)}
              className="mt-6 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {cartToDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={cancelDeleteCart}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl transition-colors dark:border-gray-700 dark:bg-gray-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon */}
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
              <Trash2 size={23} />
            </div>

            {/* Content */}
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Delete Shopping Cart?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
              Are you sure you want to delete cart{" "}
              <span className="font-semibold text-gray-800 dark:text-gray-200">
                {cartToDelete.id}
              </span>{" "}
              belonging to{" "}
              <span className="font-semibold text-gray-800 dark:text-gray-200">
                {cartToDelete.customer}
              </span>
              ? This action cannot be undone.
            </p>

            {/* Buttons */}
            <div className="mt-7 flex justify-end gap-3">
              <button
                onClick={cancelDeleteCart}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={confirmDeleteCart}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Delete Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Carts;
