
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ImagePlus,
  PackagePlus,
  X,
  ArrowLeft,
} from "lucide-react";

import { createInventory } from "../../services/inventoryApi";

const initialForm = {
  clientName: "",
  itemName: "",
  quantity: "",
  unit: "PCS",
  warehouse: "Noida",
  CS: "",
  SPOC: "",
  remarks: "",
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-purple-400 focus:ring-2 focus:ring-purple-100";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function StockEntry() {
  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);

    setImage(null);
    setPreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !Number.isFinite(Number(form.quantity)) ||
      Number(form.quantity) < 0
    ) {
      setError("Please enter a valid quantity.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (image) {
        formData.append("image", image);
      }

      await createInventory(formData);

      setForm(initialForm);
      removeImage();

      navigate("/admin/inventory");
    } catch (err) {
      setError(err.message || "Failed to save stock.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-5xl space-y-7"
    >
      {/* Heading */}
      <motion.div
        variants={sectionVariants}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate("/admin/inventory")}
              className="rounded-lg p-2 text-gray-500 transition hover:bg-white hover:text-purple-600"
            >
              <ArrowLeft size={19} />
            </button>

            <h2 className="text-2xl font-bold text-gray-900">
              Add New Stock
            </h2>
          </div>

          <p className="mt-1 pl-11 text-sm text-gray-500">
            Enter the details of incoming inventory.
          </p>
        </div>
      </motion.div>

      {/* Form */}
      <motion.form
        variants={sectionVariants}
        onSubmit={handleSubmit}
        className="space-y-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
      >
        {/* Stock Information */}
        <motion.section variants={sectionVariants}>
          <div className="mb-6">
            <h3 className="text-base font-bold text-gray-900">
              Stock Information
            </h3>
            <p className="mt-1 text-xs text-gray-400">
              Basic details about the inventory item.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {/* Client */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Client Name *
              </label>

              <motion.input
                whileFocus={{ scale: 1.01 }}
                name="clientName"
                value={form.clientName}
                onChange={handleChange}
                placeholder="Enter client name"
                className={inputClass}
                required
              />
            </div>

            {/* Item */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Item Name *
              </label>

              <motion.input
                whileFocus={{ scale: 1.01 }}
                name="itemName"
                value={form.itemName}
                onChange={handleChange}
                placeholder="Enter item name"
                className={inputClass}
                required
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Quantity *
              </label>

              <motion.input
                whileFocus={{ scale: 1.01 }}
                type="number"
                name="quantity"
                min="0"
                step="1"
                value={form.quantity}
                onChange={handleChange}
                placeholder="Enter quantity"
                className={inputClass}
                required
              />
            </div>

            {/* Unit */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Unit
              </label>

              <select
                name="unit"
                value={form.unit}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="PCS">PCS</option>
                <option value="BOX">BOX</option>
                <option value="SET">SET</option>
                <option value="KG">KG</option>
                <option value="OTHER">OTHER</option>
              </select>
            </div>

            {/* Warehouse */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Warehouse *
              </label>

              <select
                name="warehouse"
                value={form.warehouse}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="Noida">Noida</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
              </select>
            </div>

            {/* CS */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                CS
              </label>

              <input
                name="CS"
                value={form.CS}
                onChange={handleChange}
                placeholder="Enter CS name"
                className={inputClass}
              />
            </div>

            {/* SPOC */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                SPOC
              </label>

              <input
                name="SPOC"
                value={form.SPOC}
                onChange={handleChange}
                placeholder="Enter SPOC name"
                className={inputClass}
              />
            </div>
          </div>
        </motion.section>

        <div className="border-t border-gray-100" />

        {/* Remarks */}
        <motion.section variants={sectionVariants}>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Remarks
          </label>

          <textarea
            name="remarks"
            value={form.remarks}
            onChange={handleChange}
            rows={4}
            placeholder="Add any additional information..."
            className={`${inputClass} resize-none`}
          />
        </motion.section>

        <div className="border-t border-gray-100" />

        {/* Image Upload */}
        <motion.section variants={sectionVariants}>
          <h3 className="mb-2 text-sm font-semibold text-gray-700">
            Item Image
          </h3>

          <p className="mb-4 text-xs text-gray-400">
            Upload an image of the inventory item.
          </p>

          <AnimatePresence mode="wait">
            {preview ? (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative w-fit"
              >
                <img
                  src={preview}
                  alt="Item preview"
                  className="h-36 w-36 rounded-xl border border-gray-200 object-cover"
                />

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={removeImage}
                  className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1.5 text-white shadow-md"
                >
                  <X size={15} />
                </motion.button>
              </motion.div>
            ) : (
              <motion.label
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                whileHover={{ borderColor: "#a78bfa", scale: 1.01 }}
                className="flex h-36 w-full max-w-sm cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-gray-500 transition hover:bg-purple-50"
              >
                <ImagePlus size={28} />

                <span className="mt-2 text-sm font-medium">
                  Upload item image
                </span>

                <span className="mt-1 text-xs text-gray-400">
                  PNG, JPG or WEBP (Max 5MB)
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImage}
                  className="hidden"
                />
              </motion.label>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-xl bg-red-50 p-3 text-sm text-red-600"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Actions */}
        <motion.div
          variants={sectionVariants}
          className="flex flex-col justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row"
        >
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/admin/inventory")}
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </motion.button>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={!loading ? { y: -2 } : {}}
            whileTap={!loading ? { scale: 0.97 } : {}}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <PackagePlus size={18} />
            {loading ? "Saving..." : "Save Stock"}
          </motion.button>
        </motion.div>
      </motion.form>
    </motion.div>
  );
}
