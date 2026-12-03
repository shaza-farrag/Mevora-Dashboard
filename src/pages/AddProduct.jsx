// import React from 'react'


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
} from "lucide-react";
import { Link } from "react-router-dom";

function AddProduct() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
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

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(image);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [image]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const selectedImage = e.target.files?.[0];

    if (!selectedImage) return;

    if (!selectedImage.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      return;
    }

    if (selectedImage.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      return;
    }

    setImage(selectedImage);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(formData.price) <= 0) {
      toast.error("Please enter a valid product price.");
      return;
    }

    if (Number(formData.quantity) < 0) {
      toast.error("Quantity cannot be negative.");
      return;
    }

    const productData = {
      ...formData,
      price: Number(formData.price),
      comparePrice: formData.comparePrice
        ? Number(formData.comparePrice)
        : null,
      quantity: Number(formData.quantity),
      image,
    };

    console.log("Product data:", productData);

    toast.success(
      "Product details are ready! API integration is needed to save them."
    );
  };

  const handleReset = () => {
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
    toast.info("Form has been cleared.");
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200";

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/products"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600 dark:text-slate-400"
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
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Discard
          </button>

          <button
            type="submit"
            form="add-product-form"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
          >
            <Check size={17} />
            Save Product
          </button>
        </div>
      </div>

      <form
        id="add-product-form"
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-6 lg:grid-cols-3"
      >
        {/* Main Form */}
        <div className="space-y-6 lg:col-span-2">

          {/* Basic Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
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

          {/* Pricing */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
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
                />
              </div>

              <div>
                <label className={labelClass}>Product Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
            </div>
          </section>
        </div>

        {/* Side Column */}
        <div className="space-y-6">

          {/* Image Upload */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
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

            <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-indigo-500/5">
              {preview ? (
                <img
                  src={preview}
                  alt="Product preview"
                  className="h-56 w-full object-contain p-3"
                />
              ) : (
                <>
                  <div className="mb-3 rounded-full bg-white p-4 text-indigo-600 shadow-sm dark:bg-slate-800">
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
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {image && (
              <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800">
                <p className="truncate text-xs text-slate-600 dark:text-slate-300">
                  {image.name}
                </p>
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  className="ml-2 text-red-500 hover:text-red-700"
                  aria-label="Remove image"
                >
                  <X size={17} />
                </button>
              </div>
            )}
          </section>

          {/* Tips */}
          <section className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 dark:border-indigo-500/20 dark:bg-indigo-500/5">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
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
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
          >
            <Check size={18} />
            Create Product
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
