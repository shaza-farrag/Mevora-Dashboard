import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  Package,
  Plus,
  Save,
  Sparkles,
  UploadCloud,
  X,
  AlertCircle,
} from "lucide-react";
import { getProductById, updateProduct } from "../api/productsApi";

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

function EditProductSkeleton() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-4 sm:p-6 lg:p-8 animate-pulse">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="rounded-2xl bg-[#0E1629] border border-slate-800/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="h-8 w-36 bg-slate-800 rounded-full" />
            <div className="h-7 w-64 bg-slate-800 rounded-lg" />
            <div className="h-4 w-80 bg-slate-800/70 rounded" />
          </div>
          <div className="h-16 w-48 bg-slate-800/80 rounded-xl" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-2xl bg-[#0E1629] border border-slate-800/80 p-6 space-y-4">
            <div className="h-6 w-40 bg-slate-800 rounded" />
            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-square bg-slate-800 rounded-xl" />
              <div className="aspect-square bg-slate-800 rounded-xl" />
            </div>
            <div className="h-36 bg-slate-800/60 rounded-xl border border-dashed border-slate-700" />
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#0E1629] border border-slate-800/80 p-6 space-y-4">
            {[...Array(5)].map((_, idx) => (
              <div key={idx} className="space-y-2">
                <div className="h-3 w-28 bg-slate-800 rounded" />
                <div className="h-11 w-full bg-slate-800/70 rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Image states
  const [existingImages, setExistingImages] = useState([]); // [{ public_id, url }]
  const [deletedImages, setDeletedImages] = useState([]); // [public_id]
  const [newImages, setNewImages] = useState([]); // [{ file, previewUrl }]
  const [isDragging, setIsDragging] = useState(false);

  // Tags & Toggles
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [featured, setFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      shortDescription: "",
      description: "",
      price: "",
      discountPrice: "",
      stock: "",
      sku: "",
      category: "electronics",
      subcategory: "",
      brand: "",
    },
  });

  const applyProductData = (product) => {
    const prodCategory = product.category || "electronics";
    if (prodCategory && !DEFAULT_CATEGORIES.includes(prodCategory)) {
      setCategories((prev) =>
        prev.includes(prodCategory) ? prev : [prodCategory, ...prev]
      );
    }

    reset({
      name: product.name || "",
      shortDescription: product.shortDescription || "",
      description: product.description || "",
      price: product.price ?? "",
      discountPrice: product.discountPrice ?? "",
      stock: product.stock ?? 0,
      sku: product.sku || "",
      category: prodCategory,
      subcategory: product.subcategory || "",
      brand: product.brand || "",
    });

    const normalizedImages = Array.isArray(product.images)
      ? product.images.map((img, idx) =>
          typeof img === "string"
            ? { public_id: img, url: img, _key: `${idx}-${img}` }
            : {
                public_id: img.public_id || img._id || img.url,
                url: img.url,
                _key: img.public_id || img._id || `${idx}-${img.url}`,
              }
        )
      : [];

    setExistingImages(normalizedImages);
    setDeletedImages([]);
    setTags(Array.isArray(product.tags) ? product.tags : []);
    setFeatured(Boolean(product.featured));
    setIsActive(product.isActive !== undefined ? Boolean(product.isActive) : true);
  };

  // Fetch product details (manual retry)
  const loadProduct = async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const data = await getProductById(id);
      const product = data?.product || data?.data || data;

      if (!product || (!product._id && !product.id)) {
        throw new Error("Product not found");
      }

      applyProductData(product);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load product details.";
      setFetchError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isCancelled = false;

    const initFetch = async () => {
      try {
        const data = await getProductById(id);
        const product = data?.product || data?.data || data;

        if (!product || (!product._id && !product.id)) {
          throw new Error("Product not found");
        }

        if (!isCancelled) {
          applyProductData(product);
        }
      } catch (err) {
        if (!isCancelled) {
          const msg =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to load product details.";
          setFetchError(msg);
          toast.error(msg);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    if (id) {
      initFetch();
    }

    return () => {
      isCancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      newImages.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, [newImages]);

  // Handle new file selection
  const handleFilesAdded = (fileList) => {
    const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    const selected = Array.from(fileList || []);

    const validItems = [];
    selected.forEach((file) => {
      if (!validTypes.includes(file.type)) {
        toast.warning(`Skipped "${file.name}": only PNG, JPG, WEBP are supported.`);
        return;
      }
      validItems.push({
        file,
        previewUrl: URL.createObjectURL(file),
        _key: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      });
    });

    if (validItems.length > 0) {
      setNewImages((prev) => [...prev, ...validItems]);
    }
  };

  const handleRemoveExistingImage = (img) => {
    setExistingImages((prev) => prev.filter((item) => item._key !== img._key));
    if (img.public_id) {
      setDeletedImages((prev) =>
        prev.includes(img.public_id) ? prev : [...prev, img.public_id]
      );
    }
  };

  const handleRemoveNewImage = (img) => {
    URL.revokeObjectURL(img.previewUrl);
    setNewImages((prev) => prev.filter((item) => item._key !== img._key));
  };

  // Tag handlers
  const handleAddTag = () => {
    const raw = tagInput.trim();
    if (!raw) return;

    const splitTags = raw
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0 && !tags.includes(t));

    if (splitTags.length > 0) {
      setTags((prev) => [...prev, ...splitTags]);
    }
    setTagInput("");
  };

  const handleTagKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  // Submit form
  const onSubmit = async (values) => {
    if (existingImages.length === 0 && newImages.length === 0) {
      toast.error("Please keep or upload at least one product image.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...values,
        price: Number(values.price),
        discountPrice:
          values.discountPrice !== "" && values.discountPrice !== null
            ? Number(values.discountPrice)
            : "",
        stock: Number(values.stock),
        featured,
        isActive,
        tags,
        images: newImages.map((item) => item.file),
        deletedImages,
      };

      await updateProduct(id, payload);
      toast.success("Product updated successfully!");
      navigate("/products");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to update product. Please check your inputs.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <EditProductSkeleton />;
  }

  if (fetchError) {
    return (
      <div className="min-h-screen bg-[#020617] text-slate-100 p-6 flex items-center justify-center">
        <div className="max-w-md w-full rounded-2xl bg-[#0E1629] border border-red-500/30 p-8 text-center shadow-xl">
          <div className="w-14 h-14 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">
            Unable to Load Product
          </h2>
          <p className="text-sm text-slate-400 mb-6">{fetchError}</p>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors cursor-pointer"
            >
              Back to products
            </button>
            <button
              type="button"
              onClick={loadProduct}
              className="px-4 py-2.5 rounded-xl bg-[#22D3EE] hover:bg-[#06B6D4] text-[#020617] text-sm font-semibold transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalImagesCount = existingImages.length + newImages.length;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Hero Header */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0E1629] via-[#0E1629] to-[#111C35] border border-slate-800/90 p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => navigate("/products")}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/70 text-xs font-medium text-slate-300 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to products
              </button>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-[#22D3EE] shrink-0 mt-0.5">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold tracking-widest uppercase text-[#22D3EE] block">
                    EDIT PRODUCT
                  </span>
                  <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Update product details &amp; gallery
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Modify product info, manage Cloudinary images, pricing, stock, and visibility.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#020617]/60 border border-slate-800 px-4 py-3 min-w-[200px]">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE] block">
                READY
              </span>
              <p className="text-xs text-slate-300 mt-0.5">
                Validate changes and save with one click.
              </p>
            </div>
          </div>
        </div>

        {/* Main 2-Column Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column: Product Gallery */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0E1629] border border-slate-800/90 p-5 sm:p-6 shadow-xl space-y-5">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-[#22D3EE]">
                <ImagePlus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">
                  Product Gallery
                </h2>
                <p className="text-xs text-slate-400">
                  Upload and manage images ({totalImagesCount} active)
                </p>
              </div>
            </div>

            {/* Images Preview Grid */}
            {totalImagesCount > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {existingImages.map((img, idx) => (
                  <div
                    key={img._key}
                    className="group relative rounded-xl overflow-hidden bg-[#020617] border border-slate-800"
                  >
                    <div className="aspect-square w-full overflow-hidden">
                      <img
                        src={img.url}
                        alt={`Product ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="px-2.5 py-2 flex items-center justify-between bg-[#0B1221] border-t border-slate-800/80">
                      <span className="text-[11px] font-medium text-slate-300">
                        Image {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveExistingImage(img)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[11px] font-medium transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                        Remove
                      </button>
                    </div>
                  </div>
                ))}

                {newImages.map((img, idx) => (
                  <div
                    key={img._key}
                    className="group relative rounded-xl overflow-hidden bg-[#020617] border border-cyan-500/40"
                  >
                    <div className="aspect-square w-full overflow-hidden relative">
                      <img
                        src={img.previewUrl}
                        alt={`New ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#22D3EE] text-[#020617] text-[10px] font-bold">
                        New
                      </span>
                    </div>
                    <div className="px-2.5 py-2 flex items-center justify-between bg-[#0B1221] border-t border-slate-800/80">
                      <span className="text-[11px] font-medium text-cyan-300">
                        Image {existingImages.length + idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveNewImage(img)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[11px] font-medium transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Drag & Drop Upload Box */}
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFilesAdded(e.dataTransfer.files);
              }}
              className={`rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-[#22D3EE] bg-cyan-500/10"
                  : "border-slate-700/80 hover:border-cyan-500/50 bg-[#020617]/40 hover:bg-[#020617]/70"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => {
                  handleFilesAdded(e.target.files);
                  e.target.value = "";
                }}
              />
              <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-200">
                Click to upload images
              </p>
              <p className="text-xs text-slate-500 mt-1">
                PNG, JPG, WEBP • multiple files supported
              </p>
            </div>

            {deletedImages.length > 0 && (
              <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 px-3.5 py-2.5 text-xs text-amber-300 flex items-center justify-between">
                <span>
                  {deletedImages.length} image(s) marked for removal on save.
                </span>
              </div>
            )}
          </div>

          {/* Right Column: Product Details Form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0E1629] border border-slate-800/90 p-5 sm:p-6 shadow-xl space-y-5">
            {/* Product Name */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                PRODUCT NAME <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Apple MacBook Pro 16"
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
                SHORT DESCRIPTION <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                placeholder="Minimum 10 characters"
                {...register("shortDescription", {
                  required: "Short description is required",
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

            {/* Description */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                DESCRIPTION <span className="text-rose-400">*</span>
              </label>
              <textarea
                rows={4}
                placeholder="Minimum 20 characters"
                {...register("description", {
                  required: "Description is required",
                  minLength: {
                    value: 20,
                    message: "Description must be at least 20 characters",
                  },
                })}
                className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors resize-y"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-400">
                  {errors.description.message}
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
                  placeholder="0.00"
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
                  placeholder="0.00"
                  {...register("discountPrice", {
                    min: { value: 0, message: "Discount must be 0 or greater" },
                    validate: (val, formValues) => {
                      if (
                        val !== "" &&
                        val !== null &&
                        formValues.price !== "" &&
                        Number(val) > Number(formValues.price)
                      ) {
                        return "Discount price cannot exceed price";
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
                  placeholder="0"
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
                  placeholder="e.g. LAP-MBP16-M3"
                  {...register("sku")}
                  className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
                />
              </div>
            </div>

            {/* Category & Subcategory */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  CATEGORY
                </label>
                <select
                  {...register("category", { required: "Category is required" })}
                  className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#0E1629] text-white">
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1 text-xs text-rose-400">
                    {errors.category.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  SUBCATEGORY
                </label>
                <input
                  type="text"
                  placeholder="e.g. laptops"
                  {...register("subcategory")}
                  className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
                />
              </div>
            </div>

            {/* Brand */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                BRAND
              </label>
              <input
                type="text"
                placeholder="e.g. Apple"
                {...register("brand")}
                className="w-full rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
              />
            </div>

            {/* Tags */}
            <div className="rounded-xl bg-[#020617]/40 border border-slate-800/80 p-4 space-y-3">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                TAGS
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  placeholder="Type a tag and press +"
                  className="flex-1 rounded-xl bg-[#162036] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="p-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white transition-colors cursor-pointer"
                  title="Add tag"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-medium"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-white transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Add one or more tags to organize the product.
                </p>
              )}
            </div>

            {/* Featured & Active Toggles */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setFeatured((prev) => !prev)}
                className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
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
                onClick={() => setIsActive((prev) => !prev)}
                className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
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

            {/* Footer Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/80">
              <button
                type="button"
                disabled={submitting}
                onClick={() => navigate("/products")}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors disabled:opacity-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#22D3EE] hover:bg-[#06B6D4] text-[#020617] text-sm font-bold shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-60 cursor-pointer"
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
          </div>
        </form>
      </div>
    </div>
  );
}
