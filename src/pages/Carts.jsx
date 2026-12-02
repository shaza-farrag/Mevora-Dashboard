


import { useMemo, useState } from "react";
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
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Active Carts",
    value: "856",
    change: "+8.2%",
    positive: true,
    icon: ShoppingBag,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Abandoned Carts",
    value: "328",
    change: "-3.4%",
    positive: true,
    icon: Users,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "Cart Revenue",
    value: "$24,580",
    change: "+15.8%",
    positive: true,
    icon: CircleDollarSign,
    color: "bg-purple-50 text-purple-600",
  },
];

function Carts() {
  const [carts, setCarts] = useState(initialCarts);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedCart, setSelectedCart] = useState(null);

  const filteredCarts = useMemo(() => {
    return carts.filter((cart) => {
      const matchesSearch =
        cart.customer.toLowerCase().includes(search.toLowerCase()) ||
        cart.id.toLowerCase().includes(search.toLowerCase()) ||
        cart.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || cart.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [carts, search, status]);

  const deleteCart = (id) => {
    setCarts((prev) => prev.filter((cart) => cart.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Shopping Carts
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and monitor your customers' shopping carts.
          </p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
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
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  {stat.positive ? (
                    <ArrowUpRight size={15} />
                  ) : (
                    <ArrowDownRight size={15} />
                  )}
                  {stat.change}
                </span>
              </div>

              <p className="mt-5 text-sm text-gray-500">
                {stat.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-gray-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              All Shopping Carts
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Track your customers' shopping activity.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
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
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 sm:w-64"
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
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
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Cart ID</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Products</th>
                <th className="px-6 py-4 font-semibold">Total Value</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredCarts.map((cart) => (
                <tr
                  key={cart.id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-blue-600">
                    {cart.id}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600">
                        {cart.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {cart.customer}
                        </p>
                        <p className="text-xs text-gray-500">
                          {cart.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {cart.products} Items
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900">
                    ${cart.total.toLocaleString()}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    {cart.date}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        cart.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : cart.status === "Abandoned"
                            ? "bg-orange-50 text-orange-700"
                            : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {cart.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedCart(cart)}
                        title="View Cart"
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => deleteCart(cart.id)}
                        title="Delete Cart"
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>

                      <button
                        title="More options"
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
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
                    className="px-6 py-12 text-center text-sm text-gray-500"
                  >
                    No shopping carts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            Showing {filteredCarts.length} of {carts.length} carts
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled
              className="rounded-lg border border-gray-200 p-2 text-gray-400 disabled:opacity-50"
            >
              <ChevronLeft size={17} />
            </button>

            <button className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white">
              1
            </button>

            <button
              disabled
              className="rounded-lg border border-gray-200 p-2 text-gray-400"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Cart Details Modal */}
      {selectedCart && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedCart(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                Cart Details
              </h2>
              <button
                onClick={() => setSelectedCart(null)}
                className="text-gray-500 hover:text-gray-900"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <p><strong>Cart ID:</strong> {selectedCart.id}</p>
              <p><strong>Customer:</strong> {selectedCart.customer}</p>
              <p><strong>Email:</strong> {selectedCart.email}</p>
              <p><strong>Products:</strong> {selectedCart.products}</p>
              <p><strong>Total:</strong> ${selectedCart.total.toLocaleString()}</p>
              <p><strong>Status:</strong> {selectedCart.status}</p>
              <p><strong>Date:</strong> {selectedCart.date}</p>
            </div>

            <button
              onClick={() => setSelectedCart(null)}
              className="mt-6 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Carts;
