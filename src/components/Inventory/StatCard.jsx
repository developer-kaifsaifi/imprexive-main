
import {
  Package,
  PackageCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

const icons = {
  stock: Package,
  available: PackageCheck,
  dispatch: Truck,
  returned: RotateCcw,
};

export default function StatCard({
  title,
  value = 0,
  description,
  type = "stock",
}) {
  const Icon = icons[type] || Package;

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-gray-900">
            {value}
          </h3>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
          <Icon size={23} />
        </div>
      </div>

      {description && (
        <p className="mt-4 text-xs text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}
