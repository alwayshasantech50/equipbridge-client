"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, PackagePlus } from "lucide-react";
import toast from "react-hot-toast";
import { getAuthHeaders } from "@/lib/getAuthHeaders";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const categories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
];

const AddEquipmentForm = ({ initialEquipment = null }) => {
  const router = useRouter();
  const { user } = useDashboard();
  const [loading, setLoading] = useState(false);

  const editing = initialEquipment !== null;
  const adminEditing = editing && user.role === "admin";

  const handleAddEquipment = async (event) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const image = formData.get("image");

    const hasNewImage = image instanceof File && image.size > 0;

    if (!editing && !hasNewImage) {
      toast.error("Please select an equipment image.");
      return;
    }

    if (hasNewImage) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

      if (!allowedTypes.includes(image.type)) {
        toast.error("Please select a JPEG, PNG, or WebP image.");
        return;
      }

      if (image.size > 3 * 1024 * 1024) {
        toast.error("Image size cannot exceed 3 MB.");
        return;
      }
    } else {
      formData.delete("image");
    }

    if (editing) {
      formData.set("updatedAt", initialEquipment.updatedAt);
    }

    setLoading(true);

    try {
      const headers = await getAuthHeaders();

      let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/equipment`;
      let method = "POST";

      if (editing) {
        const accountType = adminEditing ? "admin" : "owner";

        url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/${accountType}/equipment/${initialEquipment._id}`;
        method = "PUT";
      }

      const response = await fetch(url, {
        method,
        headers,
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Unable to save equipment.");
        return;
      }

      toast.success(data.message || "Equipment saved successfully!");

      router.push(
        adminEditing ? "/dashboard/equipment" : "/dashboard/my-equipment",
      );
    } catch (error) {
      toast.error(error.message || "Unable to save equipment.");
    } finally {
      setLoading(false);
    }
  };

  if (user.role !== "owner" && !adminEditing) {
    return (
      <section className="rounded-3xl border border-stone-200 bg-white p-8">
        <h1 className="text-2xl font-bold">Access unavailable</h1>

        <p className="mt-4 leading-7 text-stone-600">
          Your account cannot access this equipment form.
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl">
      <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
        {adminEditing ? "Admin workspace" : "Owner workspace"}
      </p>

      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
        {editing ? "Update equipment." : "Put your equipment to work."}
      </h1>

      <p className="mt-4 max-w-2xl leading-7 text-stone-600">
        {editing
          ? "Update the details below. Saved changes will reset the listing to Pending approval."
          : "Add your equipment details and a clear photo. Your listing will be reviewed before appearing in the marketplace."}
      </p>

      <form
        onSubmit={handleAddEquipment}
        className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8"
      >
        <fieldset disabled={loading} className="space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-200 pb-5">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <PackagePlus size={25} />
            </span>

            <div>
              <h2 className="text-lg font-bold">Equipment details</h2>

              <p className="mt-1 text-xs text-stone-500">
                Complete all fields to save the listing.
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor="equipment-name"
              className="mb-2 block text-sm font-semibold"
            >
              Equipment name
            </label>

            <input
              id="equipment-name"
              name="name"
              type="text"
              defaultValue={initialEquipment?.name ?? ""}
              placeholder="Epson Full HD Projector"
              maxLength={120}
              required
              className="input h-12 w-full rounded-xl border-stone-300 bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="equipment-description"
              className="mb-2 block text-sm font-semibold"
            >
              Description
            </label>

            <textarea
              id="equipment-description"
              name="description"
              rows={4}
              defaultValue={initialEquipment?.description ?? ""}
              placeholder="Describe its features, included accessories, and suitable uses."
              maxLength={5000}
              required
              className="textarea w-full rounded-xl border-stone-300 bg-white"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="equipment-category"
                className="mb-2 block text-sm font-semibold"
              >
                Category
              </label>

              <select
                id="equipment-category"
                name="category"
                defaultValue={initialEquipment?.category ?? ""}
                required
                className="select h-12 w-full rounded-xl border-stone-300 bg-white"
              >
                <option value="" disabled>
                  Select category
                </option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="equipment-location"
                className="mb-2 block text-sm font-semibold"
              >
                Location
              </label>

              <input
                id="equipment-location"
                name="location"
                type="text"
                defaultValue={initialEquipment?.location ?? ""}
                placeholder="Dhanmondi, Dhaka"
                maxLength={150}
                required
                className="input h-12 w-full rounded-xl border-stone-300 bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="equipment-price"
                className="mb-2 block text-sm font-semibold"
              >
                Rental price per unit (USD)
              </label>

              <input
                id="equipment-price"
                name="rentalPrice"
                type="number"
                defaultValue={initialEquipment?.rentalPrice ?? ""}
                min="0.01"
                max="1000000"
                step="0.01"
                placeholder="25.00"
                required
                className="input h-12 w-full rounded-xl border-stone-300 bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="equipment-rental-type"
                className="mb-2 block text-sm font-semibold"
              >
                Rental type
              </label>

              <select
                id="equipment-rental-type"
                name="rentalType"
                defaultValue={initialEquipment?.rentalType ?? ""}
                required
                className="select h-12 w-full rounded-xl border-stone-300 bg-white"
              >
                <option value="" disabled>
                  Select rental type
                </option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="equipment-quantity"
                className="mb-2 block text-sm font-semibold"
              >
                Available quantity
              </label>

              <input
                id="equipment-quantity"
                name="availableQuantity"
                type="number"
                defaultValue={initialEquipment?.availableQuantity ?? ""}
                min="1"
                max="100000"
                step="1"
                placeholder="3"
                required
                className="input h-12 w-full rounded-xl border-stone-300 bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="equipment-condition"
                className="mb-2 block text-sm font-semibold"
              >
                Condition
              </label>

              <select
                id="equipment-condition"
                name="condition"
                defaultValue={initialEquipment?.condition ?? ""}
                required
                className="select h-12 w-full rounded-xl border-stone-300 bg-white"
              >
                <option value="" disabled>
                  Select condition
                </option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="equipment-brand"
                className="mb-2 block text-sm font-semibold"
              >
                Brand
              </label>

              <input
                id="equipment-brand"
                name="brand"
                type="text"
                defaultValue={initialEquipment?.brand ?? ""}
                placeholder="Epson"
                maxLength={80}
                required
                className="input h-12 w-full rounded-xl border-stone-300 bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="equipment-model"
                className="mb-2 block text-sm font-semibold"
              >
                Model
              </label>

              <input
                id="equipment-model"
                name="model"
                type="text"
                defaultValue={initialEquipment?.model ?? ""}
                placeholder="Enter model"
                maxLength={80}
                required
                className="input h-12 w-full rounded-xl border-stone-300 bg-white"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-amber-300 bg-amber-50 p-5">
            <label
              htmlFor="equipment-image"
              className="mb-3 block text-sm font-semibold"
            >
              Equipment image
            </label>

            <input
              id="equipment-image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              required={!editing}
              aria-describedby="equipment-image-help"
              className="file-input w-full rounded-xl border-stone-300 bg-white"
            />

            <p
              id="equipment-image-help"
              className="mt-3 text-xs leading-6 text-stone-600"
            >
              {editing
                ? "Leave this empty to keep the current image, or upload a new JPEG, PNG, or WebP image up to 3 MB."
                : "Upload one clear JPEG, PNG, or WebP photo, up to 3 MB."}
            </p>
          </div>

          <div>
            <label
              htmlFor="equipment-terms"
              className="mb-2 block text-sm font-semibold"
            >
              Rental terms and conditions
            </label>

            <textarea
              id="equipment-terms"
              name="terms"
              rows={4}
              defaultValue={initialEquipment?.terms ?? ""}
              placeholder="Explain collection, return arrangements, safe use, and responsibility for damage."
              maxLength={5000}
              required
              className="textarea w-full rounded-xl border-stone-300 bg-white"
            />
          </div>

          <div className="rounded-2xl bg-stone-100 p-5">
            <p className="text-sm font-bold">Owner information</p>

            <p className="mt-2 break-words text-sm text-stone-600">
              {initialEquipment?.ownerName || user.name}
            </p>

            <p className="mt-1 break-words text-sm text-stone-600">
              {initialEquipment?.ownerEmail || user.email}
            </p>

            <p className="mt-4 text-xs font-semibold text-amber-800">
              {editing
                ? "Saving changes will reset the listing to Pending approval."
                : "Initial listing status: Pending approval"}
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {loading ? (
              <>
                <LoaderCircle
                  size={18}
                  aria-hidden="true"
                  className="animate-spin motion-reduce:animate-none"
                />
                Saving equipment...
              </>
            ) : (
              <>
                <PackagePlus size={18} aria-hidden="true" />
                {editing ? "Save changes" : "Submit equipment"}
              </>
            )}
          </button>
        </fieldset>
      </form>
    </section>
  );
};

export default AddEquipmentForm;
