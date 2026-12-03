
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  ImagePlus,
  Package,
  Tag,
  DollarSign,
  Layers,
  Barcode,
  FileText,
  X,
  Check,
  Loader2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { createProduct } from "@/api/productsApi";

// -------------------- Skeleton --------------------

function AddProductSkeleton() {
  return (
    <div className="w-full max-w-none animate-pulse space-y-6 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-3">
          <div className="h-4 w-36 rounded bg-slate-300 dark:bg-slate-700" />
          <div className="h-9 w-56 rounded-lg bg-slate-300 dark:bg-slate-700" />
          <div className="h-4 w-72 max-w-full rounded bg-slate-200 dark:bg-slate-800" />
        </div>

        <div className="flex gap-3">
          <div className="h-11 w-24 rounded-xl bg-slate-300 dark:bg-slate-700" />
          <div className="h-11 w-36 rounded-xl bg-slate-300 dark:bg-slate-700" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="space-y-6">
          {[1, 2].map((section) => (
            <div
              key={section}
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-6 w-48 rounded bg-slate-300 dark:bg-slate-700" />

              <div className="space-y-4">
                <div className="h-11 rounded-xl bg-slate-200 dark:bg-slate-800" />
                <div className="h-32 rounded-xl bg-slate-200 dark:bg-slate-800" />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="h-11 rounded-xl bg-slate-200 dark:bg-slate-800" />
                  <div className="h-11 rounded-xl bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="h-6 w-40 rounded bg-slate-300 dark:bg-slate-700" />
            <div className="h-56 rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="h-5 w-32 rounded bg-slate-300 dark:bg-slate-700" />
            <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
          </div>

          <div className="h-12 rounded-xl bg-slate-300 dark:bg-slate-700" />
        </div>
      </div>
    </div>
  );
}

// -------------------- Add Product --------------------

function AddProduct() {
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    price: "",
    comparePrice: "",
    quantity: "",
    status: "Active",
    description: "",
  });

  // -------------------- Image Preview --------------------

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(image);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [image]);

  // -------------------- Form Change --------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -------------------- Image Change --------------------

  const handleImageChange = (e) => {
    const selectedImage = e.target.files?.[0];

    if (!selectedImage) return;

    if (!selectedImage.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (selectedImage.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setImage(selectedImage);
  };

  // -------------------- Reset Form --------------------

  const resetForm = () => {
    setFormData({
      name: "",
      sku: "",
      category: "",
      price: "",
      comparePrice: "",
      quantity: "",
      status: "Active",
      description: "",
    });

    setImage(null);

    const fileInput = document.getElementById("product-image");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleReset = () => {
    if (isSubmitting) return;

    resetForm();
    toast.info("Form has been cleared.");
  };

  // -------------------- Submit Product --------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!formData.name.trim()) {
      toast.error("Please enter a product name.");
      return;
    }

    if (!formData.category) {
      toast.error("Please select a category.");
      return;
    }

    if (!formData.price || Number(formData.price) <= 0) {
      toast.error("Please enter a valid product price.");
      return;
    }

    if (
      formData.comparePrice &&
      Number(formData.comparePrice) < 0
    ) {
      toast.error("Compare price cannot be negative.");
      return;
    }

    if (
      formData.comparePrice &&
      Number(formData.comparePrice) <= Number(formData.price)
    ) {
      toast.error("Compare price should be greater than regular price.");
      return;
    }

    if (
      formData.quantity === "" ||
      Number(formData.quantity) < 0
    ) {
      toast.error("Please enter a valid stock quantity.");
      return;
    }

    if (!image) {
      toast.error("Please upload a product image.");
      return;
    }

    const productData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      discountPrice: formData.comparePrice
        ? Number(formData.comparePrice)
        : "",
      stock: Number(formData.quantity),
      sku: formData.sku.trim(),
      category: formData.category,
      isActive: formData.status === "Active",
      featured: false,
      images: [image],
    };

    try {
      setIsSubmitting(true);

      // createProduct sends the product as multipart/form-data.
      await createProduct(productData);

      toast.success("Product created successfully!");

      resetForm();
      navigate("/products");
    } catch (error) {
      console.error("Create product error:", error);

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Failed to create product. Please try again.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // -------------------- Styles --------------------

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200";

  // -------------------- UI --------------------

  return (
    <div className="w-full max-w-none space-y-6 pb-10">
      {/* Header */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/products"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-cyan-600 dark:text-slate-400"
          >
            <ArrowLeft size={16} />
            Back to Products
          </Link>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Add New Product
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Create a new product and add it to your store.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleReset}
            disabled={isSubmitting}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Discard
          </button>

          <button
            type="submit"
            form="add-product-form"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-600/20 transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Check size={17} />
                Save Product
              </>
            )}
          </button>
        </div>
      </div>

      {/* Form */}

      <form
        id="add-product-form"
        onSubmit={handleSubmit}
        className="grid w-full grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]"
      >
        {/* Main Column */}

        <div className="min-w-0 space-y-6">
          {/* Basic Information */}

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                <Package size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">
                  Basic Information
                </h2>

                <p className="text-xs text-slate-500">
                  Enter the main product details
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className={labelClass}>
                  Product Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className={inputClass}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Product Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write a detailed description about your product..."
                  rows={5}
                  className={`${inputClass} resize-none`}
                  disabled={isSubmitting}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    <span className="inline-flex items-center gap-2">
                      <Barcode size={16} />
                      SKU
                    </span>
                  </label>

                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    placeholder="e.g. PRD-001"
                    className={inputClass}
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    <span className="inline-flex items-center gap-2">
                      <Tag size={16} />
                      Category <span className="text-red-500">*</span>
                    </span>
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={inputClass}
                    required
                    disabled={isSubmitting}
                  >
                    <option value="">Select category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Home">Home & Living</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* Pricing & Inventory */}

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                <DollarSign size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">
                  Pricing & Inventory
                </h2>

                <p className="text-xs text-slate-500">
                  Set product price and stock quantity
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Regular Price <span className="text-red-500">*</span>
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  min="0.01"
                  step="0.01"
                  className={inputClass}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Compare at Price
                </label>

                <input
                  type="number"
                  name="comparePrice"
                  value={formData.comparePrice}
                  onChange={handleChange}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className={inputClass}
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <Layers size={16} />
                    Stock Quantity <span className="text-red-500">*</span>
                  </span>
                </label>

                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                  min="0"
                  step="1"
                  className={inputClass}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className={labelClass}>Product Status</label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={isSubmitting}
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
            </div>
          </section>
        </div>

        {/* Side Column */}

        <div className="min-w-0 space-y-6">
          {/* Image Upload */}

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                <ImagePlus size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">
                  Product Image
                </h2>

                <p className="text-xs text-slate-500">
                  Upload product photo
                </p>
              </div>
            </div>

            <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-blue-500/5">
              {preview ? (
                <img
                  src={preview}
                  alt="Product preview"
                  className="h-56 w-full object-contain p-3"
                />
              ) : (
                <>
                  <div className="mb-3 rounded-full bg-white p-4 text-cyan-600 shadow-sm dark:bg-slate-800">
                    <ImagePlus size={28} />
                  </div>

                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Click to upload image
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    PNG, JPG or WEBP (Max 5MB)
                  </p>
                </>
              )}

              <input
                id="product-image"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                className="hidden"
                disabled={isSubmitting}
              />
            </label>

            {image && (
              <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800">
                <p className="truncate text-xs text-slate-600 dark:text-slate-300">
                  {image.name}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setImage(null);

                    const input = document.getElementById("product-image");
                    if (input) input.value = "";
                  }}
                  disabled={isSubmitting}
                  className="ml-2 text-red-500 hover:text-red-700 disabled:opacity-50"
                  aria-label="Remove image"
                >
                  <X size={17} />
                </button>
              </div>
            )}
          </section>

          {/* Tips */}

          <section className="rounded-2xl border border-cyan-100 bg-cyan-50/70 p-5 dark:border-cyan-500/20 dark:bg-cyan-500/5">
            <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300">
              <FileText size={18} />
              <h3 className="text-sm font-bold">Product Tips</h3>
            </div>

            <ul className="mt-4 space-y-3 text-xs leading-5 text-slate-600 dark:text-slate-300">
              <li>• Use a clear and descriptive product name.</li>
              <li>• Add a detailed description to help customers.</li>
              <li>• Use high-quality product images.</li>
              <li>• Double-check the price and stock quantity.</li>
            </ul>
          </section>

          {/* Submit */}

          <button
            type="submit"
            form="add-product-form"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-cyan-600/20 transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Creating Product...
              </>
            ) : (
              <>
                <Check size={18} />
                Create Product
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
