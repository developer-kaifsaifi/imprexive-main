
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  PackageCheck,
  ArrowLeft,
  CalendarDays,
  MapPin,
  Package,
  RotateCcw,
} from "lucide-react";

import {
  getDispatches,
  getReturns,
  createReturn,
} from "../../services/inventoryApi";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100";

const today = new Date().toLocaleDateString("en-CA");

export default function StockReturn() {
  const navigate = useNavigate();

  const [dispatches, setDispatches] = useState([]);
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    dispatchId: "",
    quantityReturned: "",
    returnWarehouse: "Noida",
    returnDate: today,
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [dispatchResponse, returnResponse] = await Promise.all([
        getDispatches(),
        getReturns(),
      ]);

      const dispatchRecords = Array.isArray(dispatchResponse.data)
        ? dispatchResponse.data
        : dispatchResponse.dispatches || [];

      const returnRecords = Array.isArray(returnResponse.data)
        ? returnResponse.data
        : returnResponse.returns || [];

      setDispatches(dispatchRecords);
      setReturns(returnRecords);
    } catch (err) {
      setError(err.message || "Failed to load dispatch records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const selectedDispatch = dispatches.find(
    (item) => item._id === form.dispatchId
  );

  const alreadyReturned = selectedDispatch
    ? returns
        .filter((item) => {
          const id =
            typeof item.dispatchId === "object"
              ? item.dispatchId?._id
              : item.dispatchId;

          return id === selectedDispatch._id;
        })
        .reduce(
          (total, item) => total + Number(item.quantityReturned || 0),
          0
        )
    : 0;

  const remainingReturnable = selectedDispatch
    ? Math.max(
        0,
        Number(selectedDispatch.quantitySent) - alreadyReturned
      )
    : 0;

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

    const quantity = Number(form.quantityReturned);

    if (!selectedDispatch) {
      setError("Please select a dispatch record.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      setError("Enter a valid return quantity.");
      return;
    }

    if (quantity > remainingReturnable) {
      setError(
        `Maximum returnable quantity is ${remainingReturnable}.`
      );
      return;
    }

    try {
      setSubmitting(true);

      await createReturn({
        dispatchId: form.dispatchId,
        quantityReturned: quantity,
        returnWarehouse: form.returnWarehouse,
        returnDate: form.returnDate,
      });

      setSuccess("Stock returned successfully!");

      setForm({
        dispatchId: "",
        quantityReturned: "",
        returnWarehouse: "Noida",
        returnDate: today,
      });

      await fetchData();
    } catch (err) {
      setError(err.message || "Failed to return stock.");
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
            Stock Return
          </h2>
        </div>

        <p className="mt-1 pl-11 text-sm text-gray-500">
          Record stock returned from an event or destination.
        </p>
      </div>

      {/* Return Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.45 }}
        className="space-y-7 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
      >
        <div>
          <h3 className="text-base font-bold text-gray-900">
            Return Information
          </h3>
          <p className="mt-1 text-xs text-gray-400">
            Select the dispatch and enter returned stock details.
          </p>
        </div>

        {/* Dispatch Selection */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Select Dispatch Record *
          </label>

          <select
            name="dispatchId"
            value={form.dispatchId}
            onChange={handleChange}
            className={inputClass}
            required
            disabled={loading}
          >
            <option value="">
              {loading ? "Loading dispatch records..." : "Select dispatch"}
            </option>

            {dispatches.map((dispatch) => {
              const inventory =
                typeof dispatch.inventoryId === "object"
                  ? dispatch.inventoryId
                  : null;

              return (
                <option key={dispatch._id} value={dispatch._id}>
                  {inventory?.itemName || "Inventory Item"} —{" "}
                  {dispatch.destination} — {dispatch.quantitySent} units
                </option>
              );
            })}
          </select>

          {!loading && dispatches.length === 0 && (
            <p className="mt-2 text-xs text-orange-500">
              No dispatch records available.
            </p>
          )}
        </div>

        {/* Selected Dispatch Details */}
        <AnimatePresence>
          {selectedDispatch && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-4 rounded-xl border border-purple-100 bg-purple-50 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-purple-600">
                    <Package size={22} />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-900">
                      {selectedDispatch.inventoryId?.itemName ||
                        "Inventory Item"}
                    </p>

                    <p className="text-xs text-gray-500">
                      {selectedDispatch.inventoryId?.clientName || ""}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-gray-500">Dispatched</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                      {selectedDispatch.quantitySent}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Already Returned</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                      {alreadyReturned}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Remaining Returnable
                    </p>
                    <p className="mt-1 text-xl font-bold text-purple-700">
                      {remainingReturnable}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-purple-100 pt-3 text-xs text-gray-500">
                  <MapPin size={14} />
                  Destination: {selectedDispatch.destination}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Return Quantity */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Return Quantity *
            </label>

            <input
              type="number"
              name="quantityReturned"
              min="1"
              max={remainingReturnable || undefined}
              step="1"
              value={form.quantityReturned}
              onChange={handleChange}
              placeholder="Enter returned quantity"
              className={inputClass}
              required
              disabled={!selectedDispatch || remainingReturnable === 0}
            />
          </div>

          {/* Return Warehouse */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Return Warehouse *
            </label>

            <select
              name="returnWarehouse"
              value={form.returnWarehouse}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="Noida">Noida</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Mumbai">Mumbai</option>
            </select>
          </div>

          {/* Return Date */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Return Date *
            </label>

            <div className="relative">
              <CalendarDays
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="date"
                name="returnDate"
                value={form.returnDate}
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

        {/* Actions */}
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
            disabled={
              submitting ||
              loading ||
              !selectedDispatch ||
              remainingReturnable === 0
            }
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RotateCcw size={18} />
            {submitting ? "Returning..." : "Return Stock"}
          </motion.button>
        </div>
      </motion.form>
    </motion.div>
  );
}
