// import React from 'react'


import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock,
  Truck,
  CheckCircle,
  XCircle,
  Eye,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  User,
  Package,
  DollarSign,
  X,
  MapPin,
  CreditCard,
  Filter,
} from "lucide-react";

const initialOrders = [
  { id: "ORD-1001", customer: "Ahmed Mohamed", email: "ahmed@gmail.com", date: "2026-12-01", items: 3, total: 245.00, status: "Completed", payment: "Paid", method: "Credit Card", address: "Cairo, Egypt" },
  { id: "ORD-1002", customer: "Sarah Ali", email: "sarah@gmail.com", date: "2026-12-01", items: 2, total: 120.50, status: "Pending", payment: "Unpaid", method: "Cash", address: "Alexandria, Egypt" },
  { id: "ORD-1003", customer: "Omar Hassan", email: "omar@gmail.com", date: "2026-11-30", items: 5, total: 560.00, status: "Processing", payment: "Paid", method: "PayPal", address: "Giza, Egypt" },
  { id: "ORD-1004", customer: "Mona Ibrahim", email: "mona@gmail.com", date: "2026-11-30", items: 1, total: 75.00, status: "Shipped", payment: "Paid", method: "Credit Card", address: "Port Said, Egypt" },
  { id: "ORD-1005", customer: "Youssef Adel", email: "youssef@gmail.com", date: "2026-11-29", items: 4, total: 320.00, status: "Cancelled", payment: "Refunded", method: "Cash", address: "Cairo, Egypt" },
  { id: "ORD-1006", customer: "Nour Ahmed", email: "nour@gmail.com", date: "2026-11-29", items: 2, total: 180.00, status: "Completed", payment: "Paid", method: "PayPal", address: "Mansoura, Egypt" },
  { id: "ORD-1007", customer: "Karim Samir", email: "karim@gmail.com", date: "2026-11-28", items: 3, total: 410.00, status: "Processing", payment: "Paid", method: "Credit Card", address: "Cairo, Egypt" },
  { id: "ORD-1008", customer: "Laila Mostafa", email: "laila@gmail.com", date: "2026-11-28", items: 1, total: 95.00, status: "Pending", payment: "Unpaid", method: "Cash", address: "Alexandria, Egypt" },
  { id: "ORD-1009", customer: "Mahmoud Tarek", email: "mahmoud@gmail.com", date: "2026-11-27", items: 6, total: 720.00, status: "Shipped", payment: "Paid", method: "Credit Card", address: "Giza, Egypt" },
  { id: "ORD-1010", customer: "Hana Mostafa", email: "hana@gmail.com", date: "2026-11-27", items: 2, total: 150.00, status: "Completed", payment: "Paid", method: "PayPal", address: "Cairo, Egypt" },
  { id: "ORD-1011", customer: "Ali Khaled", email: "ali@gmail.com", date: "2026-11-26", items: 3, total: 275.00, status: "Pending", payment: "Unpaid", method: "Cash", address: "Tanta, Egypt" },
  { id: "ORD-1012", customer: "Mariam Adel", email: "mariam@gmail.com", date: "2026-11-26", items: 4, total: 490.00, status: "Processing", payment: "Paid", method: "Credit Card", address: "Cairo, Egypt" },
  { id: "ORD-1013", customer: "Mostafa Hany", email: "mostafa@gmail.com", date: "2026-11-25", items: 1, total: 65.00, status: "Completed", payment: "Paid", method: "Cash", address: "Ismailia, Egypt" },
  { id: "ORD-1014", customer: "Salma Nabil", email: "salma@gmail.com", date: "2026-11-25", items: 5, total: 650.00, status: "Shipped", payment: "Paid", method: "PayPal", address: "Cairo, Egypt" },
  { id: "ORD-1015", customer: "Hassan Fathy", email: "hassan@gmail.com", date: "2026-11-24", items: 2, total: 210.00, status: "Cancelled", payment: "Refunded", method: "Credit Card", address: "Alexandria, Egypt" },
  { id: "ORD-1016", customer: "Farah Ahmed", email: "farah@gmail.com", date: "2026-11-24", items: 3, total: 340.00, status: "Completed", payment: "Paid", method: "Cash", address: "Cairo, Egypt" },
  { id: "ORD-1017", customer: "Ziad Mohamed", email: "ziad@gmail.com", date: "2026-11-23", items: 2, total: 190.00, status: "Processing", payment: "Paid", method: "Credit Card", address: "Giza, Egypt" },
  { id: "ORD-1018", customer: "Dina Sherif", email: "dina@gmail.com", date: "2026-11-23", items: 4, total: 580.00, status: "Pending", payment: "Unpaid", method: "Cash", address: "Port Said, Egypt" },
  { id: "ORD-1019", customer: "Amr Wael", email: "amr@gmail.com", date: "2026-11-22", items: 1, total: 85.00, status: "Shipped", payment: "Paid", method: "PayPal", address: "Cairo, Egypt" },
  { id: "ORD-1020", customer: "Reem Ashraf", email: "reem@gmail.com", date: "2026-11-22", items: 3, total: 390.00, status: "Completed", payment: "Paid", method: "Credit Card", address: "Mansoura, Egypt" },
];

const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  Processing: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  Shipped: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400",
  Cancelled: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
};

function Orders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const ordersPerPage = 8;

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
    },
    {
      title: "Pending Orders",
      value: orders.filter((o) => o.status === "Pending").length,
      icon: Clock,
      color: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
    },
    {
      title: "Processing",
      value: orders.filter((o) => o.status === "Processing").length,
      icon: Truck,
      color: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    },
    {
      title: "Completed",
      value: orders.filter((o) => o.status === "Completed").length,
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    },
  ];

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchMatch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.email.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || order.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [orders, search, statusFilter]);

  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const currentOrders = filteredOrders.slice(
    (currentPage - 1) * ordersPerPage,
    currentPage * ordersPerPage
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const updateStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );

    setSelectedOrder((prev) =>
      prev ? { ...prev, status: newStatus } : null
    );
  };

  const formatDate = (date) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Orders
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Manage and track all your store orders in one place.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <CalendarDays size={18} className="text-indigo-600" />
          <span>Order Management</span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {stat.title}
                  </p>
                  <h3 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </h3>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Updated from current orders
              </p>
            </div>
          );
        })}
      </div>

      {/* Orders Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">

        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              All Orders
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {filteredOrders.length} orders found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search orders or customers..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={statusFilter}
                onChange={(e) => handleFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-8 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:w-44"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-slate-950">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-6 py-5">
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                        {order.id}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                          {order.customer.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-white">
                            {order.customer}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {order.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-sm text-slate-600 dark:text-slate-300">
                      {formatDate(order.date)}
                    </td>

                    <td className="px-6 py-5 text-sm text-slate-600 dark:text-slate-300">
                      {order.items} items
                    </td>

                    <td className="px-6 py-5 text-sm font-bold text-slate-800 dark:text-white">
                      ${order.total.toFixed(2)}
                    </td>

                    <td className="px-6 py-5">
                      <span className={`text-xs font-semibold ${order.payment === "Paid" ? "text-emerald-600 dark:text-emerald-400" : order.payment === "Refunded" ? "text-violet-600 dark:text-violet-400" : "text-amber-600 dark:text-amber-400"}`}>
                        {order.payment}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status]}`}>
                        {order.status}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-center">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        title="View order details"
                        className="inline-flex items-center justify-center rounded-lg bg-indigo-50 p-2 text-indigo-600 transition hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-500/20"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-16 text-center">
                    <ShoppingBag size={35} className="mx-auto text-slate-300" />
                    <p className="mt-3 font-semibold text-slate-700 dark:text-slate-200">
                      No orders found
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-4 dark:border-slate-800 sm:flex-row">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Showing {filteredOrders.length === 0 ? 0 : (currentPage - 1) * ordersPerPage + 1}
            {" - "}
            {Math.min(currentPage * ordersPerPage, filteredOrders.length)}
            {" of "}
            {filteredOrders.length} orders
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                type="button"
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                  currentPage === page
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Order Details
                </h2>
                <p className="mt-1 text-sm text-indigo-600 dark:text-indigo-400">
                  {selectedOrder.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-indigo-100 p-3 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {selectedOrder.customer}
                    </p>
                    <p className="text-xs text-slate-500">
                      {selectedOrder.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Order Date</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">
                    {formatDate(selectedOrder.date)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Products</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">
                    {selectedOrder.items} items
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Payment Method</p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-slate-800 dark:text-white">
                    <CreditCard size={15} />
                    {selectedOrder.method}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Payment Status</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">
                    {selectedOrder.payment}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs text-slate-400">Shipping Address</p>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300">
                  <MapPin size={17} className="text-indigo-500" />
                  {selectedOrder.address}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <Package size={18} />
                  Total Amount
                </div>
                <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                  ${selectedOrder.total.toFixed(2)}
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Update Order Status
                </label>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => updateStatus(selectedOrder.id, e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
