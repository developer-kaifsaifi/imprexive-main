
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  History,
  Truck,
  PackageCheck,
  RefreshCw,
} from "lucide-react";

import {
  getDispatches,
  getReturns,
} from "../../services/inventoryApi";

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function StockHistory() {
  const [dispatches, setDispatches] = useState([]);
  const [returns, setReturns] = useState([]);
  const [activeTab, setActiveTab] = useState("dispatch");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const [dispatchResponse, returnResponse] = await Promise.all([
        getDispatches(),
        getReturns(),
      ]);

      setDispatches(
        Array.isArray(dispatchResponse.data)
          ? dispatchResponse.data
          : dispatchResponse.dispatches || []
      );

      setReturns(
        Array.isArray(returnResponse.data)
          ? returnResponse.data
          : returnResponse.returns || []
      );
    } catch (err) {
      setError(err.message || "Failed to fetch stock history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const tabs = [
    {
      id: "dispatch",
      label: "Dispatch History",
      count: dispatches.length,
      icon: Truck,
    },
    {
      id: "return",
      label: "Return History",
      count: returns.length,
      icon: PackageCheck,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-7"
    >
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <History size={24} className="text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">
              Stock History
            </h2>
          </div>

          <p className="mt-2 text-sm text-gray-500">
            View all stock dispatch and return records.
          </p>
        </div>

        <button
          onClick={fetchHistory}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Summary */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Dispatches</p>
              <h3 className="mt-2 text-3xl font-bold text-gray-900">
                {dispatches.length}
              </h3>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Truck size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Returns</p>
              <h3 className="mt-2 text-3xl font-bold text-gray-900">
                {returns.length}
              </h3>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
              <PackageCheck size={23} />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                active
                  ? "bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white shadow-md shadow-purple-200"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Icon size={17} />
              {tab.label}
              <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* History Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-sm text-gray-500">
            Loading history...
          </div>
        ) : activeTab === "dispatch" ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Item Name</th>
                  <th className="px-5 py-4">Client</th>
                  <th className="px-5 py-4">Destination</th>
                  <th className="px-5 py-4">Quantity</th>
                  <th className="px-5 py-4">Dispatch Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {dispatches.map((record) => {
                  const item = record.inventoryId;

                  return (
                    <tr key={record._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {item?.itemName || "-"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {item?.clientName || "-"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {record.destination}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {record.quantitySent}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {formatDate(record.dispatchDate)}
                      </td>
                    </tr>
                  );
                })}

                {dispatches.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-12 text-center text-gray-400">
                      No dispatch records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Item Name</th>
                  <th className="px-5 py-4">Destination</th>
                  <th className="px-5 py-4">Returned Qty</th>
                  <th className="px-5 py-4">Return Warehouse</th>
                  <th className="px-5 py-4">Return Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {returns.map((record) => {
                  const dispatch = record.dispatchId;
                  const item = dispatch?.inventoryId;

                  return (
                    <tr key={record._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {item?.itemName || "-"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {dispatch?.destination || "-"}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {record.quantityReturned}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {record.returnWarehouse}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {formatDate(record.returnDate)}
                      </td>
                    </tr>
                  );
                })}

                {returns.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-12 text-center text-gray-400">
                      No return records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}
