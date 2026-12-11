
import { useEffect, useState } from "react";
import {
  Package,
  MapPin,
  RefreshCw,
  Search,
} from "lucide-react";

import StatCard from "../../components/Inventory/StatCard.jsx";
import { getInventory } from "../../services/inventoryApi";

const cities = ["Noida", "Bangalore", "Mumbai"];

export default function InventoryDashboard() {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");

  const fetchInventory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getInventory();
      const records = Array.isArray(response)
        ? response
        : response.inventory || response.data || [];

      setInventory(records);
    } catch (err) {
      setError(err.message || "Failed to fetch inventory");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const filteredInventory = inventory.filter((item) => {
    const matchesCity =
      selectedCity === "All" ||
      item.warehouse === selectedCity;

    const searchText = search.toLowerCase();

    const matchesSearch =
      (item.itemName || "").toLowerCase().includes(searchText) ||
      (item.clientName || "").toLowerCase().includes(searchText);

    return matchesCity && matchesSearch;
  });

  const totalQuantity = filteredInventory.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const cityStats = cities.map((city) => ({
    name: city,
    quantity: inventory
      .filter((item) => item.warehouse === city)
      .reduce((total, item) => total + Number(item.quantity || 0), 0),
    items: inventory.filter((item) => item.warehouse === city).length,
  }));

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Inventory Overview
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage and monitor your available stock.
          </p>
        </div>

        <button
          onClick={fetchInventory}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Stock Quantity"
          value={totalQuantity}
          description="Available quantity in selected view"
          type="stock"
        />

        <StatCard
          title="Total Stock Items"
          value={filteredInventory.length}
          description="Active inventory records"
          type="available"
        />

        <StatCard
          title="Warehouse Locations"
          value={cities.length}
          description="Noida, Bangalore and Mumbai"
          type="dispatch"
        />
      </div>

      {/* City Cards */}
      <section>
        <h3 className="mb-4 text-lg font-bold text-gray-900">
          Warehouse Overview
        </h3>

        <div className="grid gap-5 md:grid-cols-3">
          {cityStats.map((city) => (
            <button
              key={city.name}
              onClick={() => setSelectedCity(city.name)}
              className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:shadow-md ${
                selectedCity === city.name
                  ? "border-purple-400 ring-2 ring-purple-100"
                  : "border-gray-100"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <MapPin size={21} />
                </div>

                <span className="text-xs font-medium text-gray-400">
                  Warehouse
                </span>
              </div>

              <h4 className="mt-4 text-lg font-bold text-gray-900">
                {city.name}
              </h4>

              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {city.quantity}
                  </p>
                  <p className="text-xs text-gray-500">
                    Available quantity
                  </p>
                </div>

                <p className="text-sm text-gray-500">
                  {city.items} records
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Inventory Table */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Available Stock
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Current inventory records
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search stock..."
                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-purple-400 sm:w-52"
              />
            </div>

            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-purple-400"
            >
              <option value="All">All Warehouses</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {loading ? (
          <div className="p-12 text-center text-sm text-gray-500">
            Loading inventory...
          </div>
        ) : filteredInventory.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <Package size={35} className="text-gray-300" />
            <p className="mt-3 font-semibold text-gray-700">
              No inventory found
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Stock records will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Item</th>
                  <th className="px-5 py-4 font-semibold">Client</th>
                  <th className="px-5 py-4 font-semibold">Warehouse</th>
                  <th className="px-5 py-4 font-semibold">Quantity</th>
                  <th className="px-5 py-4 font-semibold">CS</th>
                  <th className="px-5 py-4 font-semibold">SPOC</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredInventory.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {item.image?.url ? (
                          <img
                            src={item.image.url}
                            alt={item.itemName}
                            className="h-10 w-10 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-500">
                            <Package size={18} />
                          </div>
                        )}

                        <span className="font-semibold text-gray-800">
                          {item.itemName}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.clientName}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.warehouse}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {item.quantity} {item.unit}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.CS || "-"}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.SPOC || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
