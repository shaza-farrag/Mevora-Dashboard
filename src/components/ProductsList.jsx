
import { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEdit,
  faEye,
  faSliders,
  faStar,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { deleteProduct } from "@/api/productsApi";
import Swiper from "./Swiper";
import QuickEdit from "@/components/QuickEdit";

export default function ProductsList({
  products,
  onDeleted,
  onUpdated,
}) {
  const [selected, setSelected] = useState(null);
  const [quickEditProduct, setQuickEditProduct] = useState(null);
  const [isPending, setIsPending] = useState(false);

  async function deleteItem(id) {
    setIsPending(true);

    try {
      const data = await deleteProduct(id);

      if (data.success) {
        setSelected(null);

        try {
          await onDeleted?.();
        } catch (err) {
          console.log(err);
        }

        toast.success(data.message, {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: true,
          closeButton: false,
          className:
            "!bg-green-50 !text-green-700 !text-sm !border !border-green-200 !rounded-xl !shadow-md",
          icon: (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="size-5 text-green-700"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m8 12 3 3 5-6" />
            </svg>
          ),
        });
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setIsPending(false);
    }
  }

  function handleQuickEditSuccess(updatedProduct) {
    onUpdated?.(updatedProduct);
  }

  return (
    <div>
      <div className="grid grid-cols-1 gap-x-10 gap-y-6 bg-[#F1F5F9] p-4 dark:bg-transparent md:grid-cols-2 xl:grid-cols-3">
        {products?.map((product) => (
          <div
            key={product._id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white/80 shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:shadow-none"
          >
            <div className="relative h-64 rounded-t-3xl bg-slate-100 dark:bg-slate-800">
              <Swiper images={product.images} name={product.name} />

              {product.featured && (
                <div className="absolute left-4 top-4 z-10 flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-sm font-bold text-slate-900">
                  <FontAwesomeIcon icon={faStar} />
                  <span>Featured</span>
                </div>
              )}

              <span
                className={`absolute bottom-4 right-4 z-10 rounded-full px-3 py-1.5 text-sm font-bold shadow ${
                  product.stock === 0
                    ? "bg-rose-100/90 text-rose-600 dark:border dark:border-rose-500/30 dark:bg-rose-500/20 dark:text-rose-300"
                    : "bg-emerald-100/90 text-emerald-700 dark:border dark:border-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-300"
                }`}
              >
                {product.stock === 0
                  ? "Out of Stock"
                  : `${product.stock} in stock`}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {product.name}
              </h3>

              <p className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-zinc-500">
                {[product.category, product.subcategory, product.brand]
                  .filter(Boolean)
                  .join(" · ")}
              </p>

              <p className="my-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
                {product.shortDescription}
              </p>

              <div className="mt-2 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-black text-slate-900 dark:text-white">
                  ${product.price}
                </span>

                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  -${product.discountPrice} off
                </span>
              </div>

              {product.tags?.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500 dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-auto flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                {/* View */}
                <Link
                  to={`/products/${product._id}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-sm font-semibold text-slate-600 transition hover:border-cyan-200 hover:bg-cyan-50 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-cyan-500/40 dark:hover:text-cyan-300"
                >
                  <FontAwesomeIcon icon={faEye} className="pr-1" />
                  View
                </Link>

                {/* Edit Page */}
                <Link
                  to={`/products/edit/${product._id}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-sm font-semibold text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-violet-500/40 dark:hover:text-violet-300"
                >
                  <FontAwesomeIcon icon={faEdit} className="pr-1" />
                  Edit
                </Link>

                {/* Quick Edit Popup */}
                <button
                  type="button"
                  onClick={() => setQuickEditProduct(product)}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-sm font-semibold text-slate-600 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-amber-500/40 dark:hover:text-amber-300"
                >
                  <FontAwesomeIcon icon={faSliders} className="pr-1" />
                  Quick Edit
                </button>

                {/* Delete */}
                <button
                  type="button"
                  onClick={() => setSelected(product)}
                  className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50 p-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 dark:border-rose-500/20 dark:bg-rose-500/5 dark:text-rose-400 dark:hover:bg-rose-500/10"
                >
                  <FontAwesomeIcon icon={faTrash} className="pr-1" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Edit Popup */}
      <QuickEdit
        product={quickEditProduct}
        isOpen={!!quickEditProduct}
        onClose={() => setQuickEditProduct(null)}
        onSuccess={handleQuickEditSuccess}
      />

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!selected}
        onOpenChange={(open) =>
          !open && !isPending && setSelected(null)
        }
      >
        <AlertDialogContent>
          <AlertDialogHeader className="!flex !flex-col !items-center !text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              <FontAwesomeIcon icon={faTrash} className="text-xl" />
            </div>

            <AlertDialogTitle className="w-full text-center">
              Delete Product?
            </AlertDialogTitle>

            <AlertDialogDescription className="w-full text-center">
              Delete <strong>{selected?.name}</strong> from your products?
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="flex-row justify-center sm:justify-center">
            <AlertDialogCancel
              disabled={isPending}
              className="cursor-pointer disabled:cursor-not-allowed"
            >
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={isPending}
              className="cursor-pointer bg-red-600 text-white hover:bg-red-700 disabled:cursor-not-allowed"
              onClick={(e) => {
                e.preventDefault();
                if (selected) deleteItem(selected._id);
              }}
            >
              {isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
