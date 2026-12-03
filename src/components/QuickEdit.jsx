import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Loader2, Package, Save, Sparkles, X } from "lucide-react";
import { updateProduct } from "../api/productsApi";

const DEFAULT_CATEGORIES = [
  "electronics",
  "fashion",
  "beauty",
  "home",
  "sports",
  "books",
  "toys",
  "accessories",
];

/**
 * QuickEdit Modal Component
 * Designed to be rendered from Products page for rapid inline product updates.
 */
export default function QuickEdit({
  product,
  isOpen,
  onClose,
  onSuccess,
  onUpdate,
  onUpdated,
}) {
  const shouldShow = isOpen !== undefined ? Boolean(isOpen && product) : Boolean(product);

  const [submitting, setSubmitting] = useState(false);

  const categories = useMemo(() => {
    const prodCategory = product?.category;
    if (prodCategory && !DEFAULT_CATEGORIES.includes(prodCategory)) {
      return [prodCategory, ...DEFAULT_CATEGORIES];
    }
    return DEFAULT_CATEGORIES;
  }, [product]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      shortDescription: "",
      price: "",
      discountPrice: "",
      stock: 0,
      sku: "",
      category: "electronics",
      brand: "",
      featured: false,
      isActive: true,
    },
  });

  const featured = watch("featured");
  const isActive = watch("isActive");

  useEffect(() => {
    if (!product) return;

    reset({
      name: product.name || "",
      shortDescription: product.shortDescription || "",
      price: product.price ?? "",
      discountPrice: product.discountPrice ?? "",
      stock: product.stock ?? 0,
      sku: product.sku || "",
      category: product.category || "electronics",
      brand: product.brand || "",
      featured: Boolean(product.featured),
      isActive: product.isActive !== undefined ? Boolean(product.isActive) : true,
    });
  }, [product, reset]);

  // Close on Escape key
  useEffect(() => {
    if (!shouldShow) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !submitting) {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shouldShow, submitting, onClose]);

  if (!shouldShow) return null;

  const productId = product._id || product.id;
  const thumbnailUrl =
    product.image ||
    (Array.isArray(product.images) && product.images[0]?.url) ||
    (Array.isArray(product.images) && typeof product.images[0] === "string"
      ? product.images[0]
      : null);

  const onSubmit = async (values) => {
    if (!productId) {
      toast.error("Invalid product ID.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: values.name,
        shortDescription: values.shortDescription,
        description: product.description,
        price: Number(values.price),
        discountPrice:
          values.discountPrice !== "" && values.discountPrice !== null
            ? Number(values.discountPrice)
            : "",
        stock: Number(values.stock),
        sku: values.sku,
        category: values.category,
        subcategory: product.subcategory,
        brand: values.brand,
        tags: Array.isArray(product.tags) ? product.tags : undefined,
        featured,
        isActive,
      };

      const res = await updateProduct(productId, payload);
      const updated = res?.product || res?.data || res;

      toast.success("Product quick-updated successfully!");
      onSuccess?.(updated);
      onUpdate?.(updated);
      onUpdated?.(updated);
      onClose?.();
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to update product.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose?.();
        }
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0E1629] border border-slate-800 shadow-2xl text-slate-100">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0E1629]/95 backdrop-blur border-b border-slate-800/90">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE]" />
            <h2 className="text-base sm:text-lg font-bold text-white">
              Quick Edit Product
            </h2>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={() => onClose?.()}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
            aria-label="Close quick edit"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Product Summary Strip */}
        <div className="mx-6 mt-5 p-3 rounded-xl bg-[#020617]/60 border border-slate-800/80 flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-slate-800 overflow-hidden shrink-0 flex items-center justify-center border border-slate-700/70">
            {thumbnailUrl ? (
              <img
                src={thumbnailUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <Package className="w-5 h-5 text-slate-400" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white truncate">
              {product.name}
            </p>
            <p className="text-xs text-slate-400 truncate">
              {[product.category, product.brand, product.sku]
                .filter(Boolean)
                .join(" · ") || "Product details"}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          {/* Product Name */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              PRODUCT NAME <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              {...register("name", {
                required: "Product name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              })}
              className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-400">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              SHORT DESCRIPTION
            </label>
            <input
              type="text"
              {...register("shortDescription", {
                minLength: {
                  value: 10,
                  message: "Short description must be at least 10 characters",
                },
              })}
              className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
            />
            {errors.shortDescription && (
              <p className="mt-1 text-xs text-rose-400">
                {errors.shortDescription.message}
              </p>
            )}
          </div>

          {/* Price & Discount Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                PRICE <span className="text-rose-400">*</span>
              </label>
              <input
                type="number"
                step="any"
                min="0"
                {...register("price", {
                  required: "Price is required",
                  min: { value: 0, message: "Price must be 0 or greater" },
                })}
                className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-rose-400">
                  {errors.price.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                DISCOUNT PRICE
              </label>
              <input
                type="number"
                step="any"
                min="0"
                {...register("discountPrice", {
                  min: { value: 0, message: "Discount must be 0 or greater" },
                  validate: (val, formValues) => {
                    if (
                      val !== "" &&
                      val !== null &&
                      formValues.price !== "" &&
                      Number(val) > Number(formValues.price)
                    ) {
                      return "Discount cannot exceed price";
                    }
                    return true;
                  },
                })}
                className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
              />
              {errors.discountPrice && (
                <p className="mt-1 text-xs text-rose-400">
                  {errors.discountPrice.message}
                </p>
              )}
            </div>
          </div>

          {/* Stock & SKU */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                STOCK <span className="text-rose-400">*</span>
              </label>
              <input
                type="number"
                min="0"
                {...register("stock", {
                  required: "Stock is required",
                  min: { value: 0, message: "Stock cannot be negative" },
                })}
                className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
              />
              {errors.stock && (
                <p className="mt-1 text-xs text-rose-400">
                  {errors.stock.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                SKU
              </label>
              <input
                type="text"
                {...register("sku")}
                className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
              />
            </div>
          </div>

          {/* Category & Brand */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                CATEGORY
              </label>
              <select
                {...register("category")}
                className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#0E1629] text-white">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                BRAND
              </label>
              <input
                type="text"
                {...register("brand")}
                className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
              />
            </div>
          </div>

          {/* Featured & Active */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setValue("featured", !featured)}
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                featured
                  ? "bg-cyan-500/15 border-cyan-500/50 text-cyan-200"
                  : "bg-[#162036]/70 border-slate-700/80 text-slate-400 hover:text-slate-200"
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  featured ? "border-[#22D3EE] bg-[#22D3EE]" : "border-slate-500"
                }`}
              >
                {featured && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#020617]" />
                )}
              </span>
              <Sparkles className="w-3.5 h-3.5" />
              Featured
            </button>

            <button
              type="button"
              onClick={() => setValue("isActive", !isActive)}
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-cyan-500/15 border-cyan-500/50 text-cyan-200"
                  : "bg-[#162036]/70 border-slate-700/80 text-slate-400 hover:text-slate-200"
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  isActive ? "border-[#22D3EE] bg-[#22D3EE]" : "border-slate-500"
                }`}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#020617]" />
                )}
              </span>
              Active
            </button>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/80">
            <button
              type="button"
              disabled={submitting}
              onClick={() => onClose?.()}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors disabled:opacity-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22D3EE] hover:bg-[#06B6D4] text-[#020617] text-sm font-bold shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Product
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
