
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import {
  Search,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  Loader2,
  RefreshCw,
  ShoppingBag,
  User,
  MapPin,
  CreditCard,
  Package,
} from "lucide-react";

import {
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} from "@/api/ordersApi";

// -------------------- Constants --------------------

const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

const PAYMENT_STATUSES = ["pending", "paid", "failed", "refunded"];

const statusStyles = {
  pending:
    "border-amber-400/30 bg-amber-400/10 text-amber-400",
  confirmed:
    "border-sky-400/30 bg-sky-400/10 text-sky-400",
  processing:
    "border-blue-400/30 bg-blue-400/10 text-blue-400",
  shipped:
    "border-cyan-400/30 bg-cyan-400/10 text-cyan-400",
  delivered:
    "border-emerald-400/30 bg-emerald-400/10 text-emerald-400",
  cancelled:
    "border-red-400/30 bg-red-400/10 text-red-400",
  returned:
    "border-orange-400/30 bg-orange-400/10 text-orange-400",
};

const paymentStyles = {
  pending: "bg-amber-500/15 text-amber-400",
  paid: "bg-emerald-500/15 text-emerald-400",
  failed: "bg-red-500/15 text-red-400",
  refunded: "bg-violet-500/15 text-violet-400",
};

const formatLabel = (value = "") =>
  String(value)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const getOrderId = (order) => order?._id || order?.id || "";

const getOrderCode = (order) => {
  const id = String(getOrderId(order));
  return id ? `#${id.slice(-8).toUpperCase()}` : "N/A";
};

const getCustomerName = (order) =>
  order?.user?.username ||
  order?.user?.fullname ||
  order?.user?.name ||
  order?.shippingAddress?.fullName ||
  "Unknown Customer";

const getCustomerEmail = (order) =>
  order?.user?.email || "—";

const getCustomerInitial = (order) =>
  getCustomerName(order).charAt(0).toUpperCase();

const getOrderDate = (order) => {
  const date = order?.createdAt || order?.updatedAt;

  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getPaymentMethod = (order) =>
  order?.paymentMethod || "—";

const getPaymentStatus = (order) =>
  String(order?.paymentStatus || "pending").toLowerCase();

const getOrderStatus = (order) =>
  String(order?.status || "pending").toLowerCase();

const getOrderTotal = (order) =>
  Number(order?.totalPrice ?? 0);

const formatMoney = (amount) =>
  `${Number(amount || 0).toLocaleString("en-EG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} EGP`;

const getItemsCount = (order) => {
  if (typeof order?.itemCount === "number") return order.itemCount;

  return (order?.items || []).reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );
};

const getShippingAddress = (order) => {
  const address = order?.shippingAddress;

  if (!address) return null;

  return [
    address.fullName,
    address.phone,
    address.address,
    address.city,
    address.country,
    address.postalCode,
  ].filter(Boolean);
};

const getOrdersArray = (response) =>
  Array.isArray(response?.orders) ? response.orders : [];

const getOrderResponse = (response) =>
  response?.order || response?.data?.order || response?.data || response;

// -------------------- Skeleton --------------------

function OrdersSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="space-y-3">
          <div className="h-3 w-32 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-28 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="h-14 w-36 rounded-xl bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row">
        <div className="h-10 flex-1 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-10 w-full rounded-lg bg-slate-200 dark:bg-slate-800 lg:w-28" />
        <div className="h-10 w-full rounded-lg bg-slate-200 dark:bg-slate-800 lg:w-28" />
        <div className="h-10 w-full rounded-lg bg-slate-200 dark:bg-slate-800 lg:w-28" />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-6 gap-4 bg-slate-100 p-5 dark:bg-slate-800">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-3 rounded bg-slate-200 dark:bg-slate-700"
            />
          ))}
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-6 items-center gap-4 p-5"
            >
              <div className="h-4 w-20 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="space-y-2">
                  <div className="h-3 w-20 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-2 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
              <div className="h-4 w-20 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-6 w-24 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// -------------------- Status Badge --------------------

function StatusBadge({ status }) {
  const normalized = String(status || "pending").toLowerCase();

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold ${
        statusStyles[normalized] ||
        "border-slate-400/30 bg-slate-400/10 text-slate-400"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {formatLabel(normalized)}
    </span>
  );
}

// -------------------- Payment Badge --------------------

function PaymentBadge({ status }) {
  const normalized = String(status || "pending").toLowerCase();

  return (
    <span
      className={`block w-full rounded px-2 py-1 text-[10px] font-bold uppercase ${
        paymentStyles[normalized] ||
        "bg-slate-500/15 text-slate-400"
      }`}
    >
      {formatLabel(normalized)}
    </span>
  );
}

// -------------------- Orders Component --------------------

function Orders() {
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [totalOrders, setTotalOrders] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [methodFilter, setMethodFilter] = useState("all");

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [adminNote, setAdminNote] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const ordersPerPage = 20;

  // -------------------- Fetch Orders --------------------

  const fetchOrders = async (page = currentPage) => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page,
        limit: ordersPerPage,
        sortBy: "createdAt",
        sortDir: "desc",
      };

      if (statusFilter !== "all") {
        params.status = statusFilter;
      }

      if (paymentFilter !== "all") {
        params.paymentStatus = paymentFilter;
      }

      const response = await getAllOrders(params);

      const fetchedOrders = getOrdersArray(response);

      setOrders(fetchedOrders);
      setTotalOrders(Number(response?.total ?? fetchedOrders.length));
      setCurrentPage(Number(response?.currentPage ?? page));
      setTotalPages(Number(response?.totalPages ?? 1));
    } catch (err) {
      const message =
        err?.response?.data?.message || "Failed to load orders.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(currentPage);
    // Fetch again when page or server-side filters change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, statusFilter, paymentFilter]);

  // -------------------- Payment Methods --------------------

  const paymentMethods = useMemo(() => {
    return [
      ...new Set(
        orders
          .map((order) => getPaymentMethod(order))
          .filter((method) => method && method !== "—")
      ),
    ];
  }, [orders]);

  // -------------------- Local Search & Method Filter --------------------

  const visibleOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        getOrderId(order).toLowerCase().includes(query) ||
        getOrderCode(order).toLowerCase().includes(query) ||
        getCustomerName(order).toLowerCase().includes(query) ||
        getCustomerEmail(order).toLowerCase().includes(query);

      const matchesMethod =
        methodFilter === "all" ||
        String(getPaymentMethod(order)).toLowerCase() ===
          methodFilter.toLowerCase();

      return matchesSearch && matchesMethod;
    });
  }, [orders, search, methodFilter]);

  // -------------------- Filter Handlers --------------------

  const handleStatusFilter = (value) => {
    setCurrentPage(1);
    setStatusFilter(value);
  };

  const handlePaymentFilter = (value) => {
    setCurrentPage(1);
    setPaymentFilter(value);
  };

  const handleMethodFilter = (value) => {
    setMethodFilter(value);
  };

  // -------------------- Order Details --------------------

  const handleViewOrder = async (order) => {
    const id = getOrderId(order);

    if (!id) {
      toast.error("Order ID is missing.");
      return;
    }

    try {
      setDetailsLoading(true);
      setSelectedOrder(null);
      setAdminNote("");

      const response = await getOrderById(id);
      const details = getOrderResponse(response);

      setSelectedOrder(details);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to load order details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // -------------------- Update Status --------------------

  const handleUpdateStatus = async (newStatus) => {
    if (!selectedOrder || updatingStatus) return;

    const currentStatus = getOrderStatus(selectedOrder);

    if (newStatus === currentStatus) return;

    try {
      setUpdatingStatus(true);

      const id = getOrderId(selectedOrder);

      const response = await updateOrderStatus(
        id,
        newStatus,
        adminNote.trim()
      );

      const updatedOrder =
        response?.order || response?.data?.order || null;

      setSelectedOrder((prev) => ({
        ...prev,
        ...(updatedOrder || {}),
        status: newStatus,
      }));

      setOrders((prev) =>
        prev.map((order) =>
          getOrderId(order) === id
            ? { ...order, status: newStatus }
            : order
        )
      );

      setAdminNote("");
      toast.success("Order status updated successfully!");

      // Refresh the current page with backend data.
      fetchOrders(currentPage);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to update order status."
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  // -------------------- Loading --------------------

  if (loading && orders.length === 0) {
    return <OrdersSkeleton />;
  }

  // -------------------- Error --------------------

  if (error && orders.length === 0) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#111827]">
        <ShoppingBag size={38} className="text-slate-400" />

        <h2 className="text-lg font-bold text-slate-800 dark:text-white">
          Unable to load orders
        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          {error}
        </p>

        <button
          type="button"
          onClick={() => fetchOrders(currentPage)}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  // -------------------- Main UI --------------------

  return (
    <div className="space-y-6 bg-[#F1F5F9] p-4 dark:bg-transparent">
      {/* Header */}

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Admin · Management
          </p>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Orders
          </h1>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-[#111827]">
          <span className="text-2xl font-bold text-slate-900 dark:text-white">
            {totalOrders.toLocaleString()}
          </span>

          <span className="text-xs text-slate-500 dark:text-slate-400">
            total orders
          </span>
        </div>
      </div>

      {/* Search & Filters */}

      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, customer..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 dark:border-slate-700 dark:bg-[#111827] dark:text-white"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => handleStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-white"
        >
          <option value="all">All statuses</option>
          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {formatLabel(status)}
            </option>
          ))}
        </select>

        <select
          value={paymentFilter}
          onChange={(e) => handlePaymentFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-white"
        >
          <option value="all">All payments</option>
          {PAYMENT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {formatLabel(status)}
            </option>
          ))}
        </select>

        <select
          value={methodFilter}
          onChange={(e) => handleMethodFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-white"
        >
          <option value="all">All methods</option>
          {paymentMethods.map((method) => (
            <option key={method} value={method}>
              {formatLabel(method)}
            </option>
          ))}
        </select>
      </div>

      {/* Orders Table */}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#111827]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#172235]">
              <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="px-5 py-5">Order</th>
                <th className="px-5 py-5">Customer</th>
                <th className="px-5 py-5">Date</th>
                <th className="px-5 py-5">Status</th>
                <th className="px-5 py-5">Payment</th>
                <th className="px-5 py-5">Total</th>
                <th className="px-5 py-5 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleOrders.length > 0 ? (
                visibleOrders.map((order) => (
                  <tr
                    key={getOrderId(order)}
                    className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    {/* Order */}

                    <td className="px-5 py-5">
                      <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {getOrderCode(order)}
                      </span>
                    </td>

                    {/* Customer */}

                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                          {getCustomerInitial(order)}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800 dark:text-white">
                            {getCustomerName(order)}
                          </p>

                          <p className="mt-1 truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {getCustomerEmail(order)}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Date */}

                    <td className="px-5 py-5 text-xs text-slate-500 dark:text-slate-400">
                      {getOrderDate(order)}
                    </td>

                    {/* Status */}

                    <td className="px-5 py-5">
                      <StatusBadge status={getOrderStatus(order)} />
                    </td>

                    {/* Payment */}

                    <td className="px-5 py-5">
                      <div className="w-32 space-y-2">
                        <PaymentBadge status={getPaymentStatus(order)} />

                        <p className="text-[10px] text-slate-500 dark:text-slate-400">
                          {formatLabel(getPaymentMethod(order))}
                        </p>
                      </div>
                    </td>

                    {/* Total */}

                    <td className="px-5 py-5 text-sm font-bold text-slate-800 dark:text-slate-100">
                      {formatMoney(getOrderTotal(order))}
                    </td>

                    {/* Action */}

                    <td className="px-5 py-5 text-center">
                      <button
                        type="button"
                        onClick={() => handleViewOrder(order)}
                        title="View order details"
                        className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-indigo-500 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-20 text-center">
                    <ShoppingBag
                      size={35}
                      className="mx-auto text-slate-300 dark:text-slate-600"
                    />

                    <p className="mt-3 font-semibold text-slate-700 dark:text-slate-200">
                      No orders found
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 px-5 py-4 dark:border-slate-800 sm:flex-row">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Page {currentPage} of {totalPages}
            <span className="mx-2">·</span>
            {totalOrders.toLocaleString()} total orders
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1 || loading}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              {currentPage}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages || loading}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* Loading Overlay */}

      {loading && orders.length > 0 && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl">
          <Loader2 size={16} className="animate-spin" />
          Updating orders...
        </div>
      )}

      {/* Order Details Loading */}

      {detailsLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-3 rounded-xl bg-white px-6 py-5 dark:bg-[#172235]">
            <Loader2 size={20} className="animate-spin text-indigo-500" />
            <span className="text-sm font-semibold text-slate-700 dark:text-white">
              Loading order details...
            </span>
          </div>
        </div>
      )}

      {/* Order Details Modal */}

      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => !updatingStatus && setSelectedOrder(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#111827]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Order Details
                </p>

                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {getOrderCode(selectedOrder)}
                </h2>
              </div>

              <button
                type="button"
                disabled={updatingStatus}
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5">
              {/* Customer */}

              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-indigo-100 p-3 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <User size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {getCustomerName(selectedOrder)}
                    </p>

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {getCustomerEmail(selectedOrder)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Information */}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Order Date</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">
                    {getOrderDate(selectedOrder)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Items</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">
                    {getItemsCount(selectedOrder)} items
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Payment Method</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">
                    {formatLabel(getPaymentMethod(selectedOrder))}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Payment Status</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">
                    {formatLabel(getPaymentStatus(selectedOrder))}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Transaction ID</p>
                  <p className="mt-1 break-all text-sm font-semibold text-slate-800 dark:text-white">
                    {selectedOrder.transactionId || "—"}
                  </p>
                </div>
              </div>

              {/* Products */}

              <div>
                <h3 className="mb-3 text-sm font-bold text-slate-800 dark:text-white">
                  Products
                </h3>

                <div className="space-y-3">
                  {(selectedOrder.items || []).map((item, index) => (
                    <div
                      key={item._id || item.product || index}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name || "Product"}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-400 dark:bg-slate-800">
                          <Package size={20} />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-800 dark:text-white">
                          {item.name || "Product"}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          Quantity: {item.quantity || 0}
                        </p>
                      </div>

                      <p className="text-sm font-bold text-slate-800 dark:text-white">
                        {formatMoney(
                          Number(item.price || 0) *
                            Number(item.quantity || 0)
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}

              <div>
                <h3 className="mb-3 text-sm font-bold text-slate-800 dark:text-white">
                  Shipping Address
                </h3>

                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-indigo-500"
                    />

                    <div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
                      {getShippingAddress(selectedOrder)?.map(
                        (part, index) => (
                          <p key={index}>{part}</p>
                        )
                      ) || <p>No shipping address available.</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Summary */}

              <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span>{formatMoney(selectedOrder.subtotal)}</span>
                </div>

                <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>Shipping Fee</span>
                  <span>{formatMoney(selectedOrder.shippingFee)}</span>
                </div>

                <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>Tax</span>
                  <span>{formatMoney(selectedOrder.tax)}</span>
                </div>

                <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>Discount</span>
                  <span>{formatMoney(selectedOrder.discount)}</span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-3 dark:border-slate-700">
                  <span className="font-bold text-slate-800 dark:text-white">
                    Total
                  </span>

                  <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                    {formatMoney(getOrderTotal(selectedOrder))}
                  </span>
                </div>
              </div>

              {/* Update Status */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Update Order Status
                </label>

                <select
                  value={getOrderStatus(selectedOrder)}
                  disabled={updatingStatus}
                  onChange={(e) => handleUpdateStatus(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {formatLabel(status)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Admin Note */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Admin Note
                </label>

                <textarea
                  rows={3}
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="Write an optional note..."
                  disabled={updatingStatus}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <button
                type="button"
                disabled={updatingStatus}
                onClick={() => setSelectedOrder(null)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:opacity-60"
              >
                {updatingStatus ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Done"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
