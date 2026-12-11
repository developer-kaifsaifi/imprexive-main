
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Truck,
  Package,
  ArrowLeft,
  CalendarDays,
  MapPin,
} from "lucide-react";

import {
  getInventory,
  createDispatch,
} from "../../services/inventoryApi";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100";

const today = new Date().toLocaleDateString("en-CA");

export default function StockDispatch() {
  const navigate = useNavigate();

  const [inventory, setInventory] = useState([]);
  const [loadingInventory, setLoadingInventory] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    inventoryId: "",
    destination: "",
    quantitySent: "",
    dispatchDate: today,
  });

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        setLoadingInventory(true);

        const response = await getInventory();

        const records = Array.isArray(response.data)
          ? response.data
          : response.inventory || [];

        setInventory(records);
      } catch (err) {
        setError(err.message || "Failed to load inventory.");
      } finally {
        setLoadingInventory(false);
      }
    };

    fetchInventory();
  }, []);

  const selectedInventory = inventory.find(
    (item) => item._id === form.inventoryId
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const quantity = Number(form.quantitySent);

    if (!selectedInventory) {
      setError("Please select an inventory item.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      setError("Enter a valid dispatch quantity.");
      return;
    }

    if (quantity > selectedInventory.quantity) {
      setError(
        `Only ${selectedInventory.quantity} units are available.`
      );
      return;
    }

    try {
      setSubmitting(true);

      await createDispatch({
        inventoryId: form.inventoryId,
        destination: form.destination.trim(),
        quantitySent: quantity,
        dispatchDate: form.dispatchDate,
      });

      setSuccess("Stock dispatched successfully!");

      setForm({
        inventoryId: "",
        destination: "",
        quantitySent: "",
        dispatchDate: today,
      });

      const response = await getInventory();

      const records = Array.isArray(response.data)
        ? response.data
        : response.inventory || [];

      setInventory(records);
    } catch (err) {
      setError(err.message || "Failed to dispatch stock.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-5xl space-y-7"
    >
      {/* Heading */}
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
            Stock Dispatch
          </h2>
        </div>

        <p className="mt-1 pl-11 text-sm text-gray-500">
          Dispatch available stock to an event or destination.
        </p>
      </div>

      {/* Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.45 }}
        className="space-y-7 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
      >
        <div>
          <h3 className="text-base font-bold text-gray-900">
            Dispatch Information
          </h3>
          <p className="mt-1 text-xs text-gray-400">
            Select stock and enter dispatch details.
          </p>
        </div>

        {/* Inventory Selection */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Select Inventory Item *
          </label>

          <select
            name="inventoryId"
            value={form.inventoryId}
            onChange={handleChange}
            className={inputClass}
            required
            disabled={loadingInventory}
          >
            <option value="">
              {loadingInventory
                ? "Loading inventory..."
                : "Select an item"}
            </option>

            {inventory.map((item) => (
              <option key={item._id} value={item._id}>
                {item.itemName} — {item.warehouse} (
                {item.quantity} {item.unit})
              </option>
            ))}
          </select>

          {!loadingInventory && inventory.length === 0 && (
            <p className="mt-2 text-xs text-orange-500">
              No inventory records available.
            </p>
          )}
        </div>

        {/* Selected Item Details */}
        <AnimatePresence>
          {selectedInventory && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-4 rounded-xl border border-purple-100 bg-purple-50 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white text-purple-600">
                  {selectedInventory.image?.url ? (
                    <img
                      src={selectedInventory.image.url}
                      alt={selectedInventory.itemName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Package size={23} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900">
                    {selectedInventory.itemName}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {selectedInventory.clientName} ·{" "}
                    {selectedInventory.warehouse}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xl font-bold text-purple-700">
                    {selectedInventory.quantity}
                  </p>
                  <p className="text-xs text-gray-500">
                    Available
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Destination */}
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Destination / Event Name *
            </label>

            <div className="relative">
              <MapPin
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                name="destination"
                value={form.destination}
                onChange={handleChange}
                placeholder="Enter event name or destination"
                className={`${inputClass} pl-10`}
                required
              />
            </div>
          </div>

          {/* Quantity */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Dispatch Quantity *
            </label>

            <input
              type="number"
              name="quantitySent"
              min="1"
              max={selectedInventory?.quantity || undefined}
              step="1"
              value={form.quantitySent}
              onChange={handleChange}
              placeholder="Enter quantity"
              className={inputClass}
              required
            />
          </div>

          {/* Dispatch Date */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Dispatch Date *
            </label>

            <div className="relative">
              <CalendarDays
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="date"
                name="dispatchDate"
                value={form.dispatchDate}
                onChange={handleChange}
                className={`${inputClass} pl-10`}
                required
              />
            </div>
          </div>
        </div>

        {/* Messages */}
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-xl bg-red-50 p-3 text-sm text-red-600"
            >
              {error}
            </motion.p>
          )}

          {success && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-xl bg-green-50 p-3 text-sm text-green-700"
            >
              {success}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Buttons */}
        <div className="flex flex-col justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/admin/inventory")}
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </motion.button>

          <motion.button
            type="submit"
            disabled={submitting || loadingInventory}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Truck size={18} />
            {submitting ? "Dispatching..." : "Dispatch Stock"}
          </motion.button>
        </div>
      </motion.form>
    </motion.div>
  );
}
