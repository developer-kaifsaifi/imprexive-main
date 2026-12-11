
import { Link } from "react-router-dom";
import { Boxes, Truck, Megaphone, ArrowUpRight } from "lucide-react";
import AuthenticatedNavbar from "../components/AuthenticatedNavbar";

const modules = [
  {
    title: "Inventory",
    description: "Manage stock, dispatch and returns.",
    icon: Boxes,
    path: "/admin/inventory",
    available: true,
  },
  {
    title: "Courier",
    description: "Manage courier records and deliveries.",
    icon: Truck,
    path: "/admin/courier",
    available: true,
  },
  {
    title: "Campaign",
    description: "Campaign management will be available soon.",
    icon: Megaphone,
    available: false,
  },
];

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-[#F8F7FB] px-5 py-10 sm:px-10 lg:px-16">

      <AuthenticatedNavbar />

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-12">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white shadow-lg shadow-purple-200">
            <Boxes size={25} />
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-600">
            Imprexive Admin Panel
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
            Select a module to manage your workspace.
          </p>
        </div>

        {/* Modules */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => {
            const Icon = module.icon;

            const content = (
              <div
                className={`group relative flex h-full min-h-56 flex-col rounded-2xl border bg-white p-7 transition-all duration-300 ${
                  module.available
                    ? "border-gray-100 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50"
                    : "border-gray-100"
                }`}
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 text-purple-700">
                    <Icon size={27} />
                  </div>

                  {module.available ? (
                    <ArrowUpRight
                      size={21}
                      className="text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-600"
                    />
                  ) : (
                    <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                      Coming Soon
                    </span>
                  )}
                </div>

                <div className="mt-auto">
                  <h2 className="text-xl font-bold text-gray-900">
                    {module.title}
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {module.description}
                  </p>

                  {module.available && (
                    <p className="mt-5 text-sm font-semibold text-purple-600">
                      Open Module →
                    </p>
                  )}
                </div>
              </div>
            );

            return module.available ? (
              <Link
                key={module.title}
                to={module.path}
                className="block h-full"
              >
                {content}
              </Link>
            ) : (
              <div key={module.title} className="h-full cursor-not-allowed">
                {content}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-gray-200 pt-6">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Imprexive Marketing Solution.
            All rights reserved.
          </p>
        </div>

      </div>
    </main>
  );
}
