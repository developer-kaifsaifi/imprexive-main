
import {
  Megaphone,
  Users,
  CalendarCheck,
  TrendingUp,
  ArrowUpRight,
  Plus,
  Activity,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Campaigns",
    value: "—",
    subtitle: "All campaigns",
    icon: Megaphone,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    title: "Active Campaigns",
    value: "—",
    subtitle: "Currently running",
    icon: CalendarCheck,
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
  {
    title: "Total Registrations",
    value: "—",
    subtitle: "Across all campaigns",
    icon: Users,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    title: "Registration Growth",
    value: "—",
    subtitle: "Performance overview",
    icon: TrendingUp,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

export default function CampaignDashboard() {
  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Campaign Overview
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Monitor and manage your marketing campaigns.
          </p>
        </div>

        <Link
          to="/admin/campaign/create"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          <Plus size={18} />
          Create Campaign
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                >
                  <Icon size={23} />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-gray-300 transition group-hover:text-purple-500"
                />
              </div>

              <p className="mt-5 text-sm font-medium text-gray-500">
                {item.title}
              </p>

              <h3 className="mt-1 text-2xl font-bold text-gray-900">
                {item.value}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                {item.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid gap-6 xl:grid-cols-3">

        {/* Campaign Activity */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Campaign Activity
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Your recent campaign activity will appear here.
              </p>
            </div>

            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <Activity size={20} />
            </div>
          </div>

          <div className="flex min-h-64 flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50">
              <Megaphone size={30} className="text-gray-300" />
            </div>

            <h4 className="font-semibold text-gray-800">
              No campaign activity yet
            </h4>

            <p className="mt-2 max-w-sm text-sm text-gray-400">
              Once campaigns are created, their activity will be displayed here.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6">
          <h3 className="text-lg font-bold text-gray-900">
            Quick Actions
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Manage your campaign workspace.
          </p>

          <div className="mt-6 space-y-3">

            <Link
              to="/admin/campaign/create"
              className="flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-purple-200 hover:bg-purple-50/50"
            >
              <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                <Plus size={19} />
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Create Campaign
                </p>
                <p className="mt-0.5 text-xs text-gray-400">
                  Launch a new campaign
                </p>
              </div>
            </Link>

            <Link
              to="/admin/campaign/campaigns"
              className="flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-purple-200 hover:bg-purple-50/50"
            >
              <div className="rounded-lg bg-pink-50 p-2 text-pink-600">
                <Megaphone size={19} />
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  View Campaigns
                </p>
                <p className="mt-0.5 text-xs text-gray-400">
                  Explore all campaigns
                </p>
              </div>
            </Link>

            <Link
              to="/admin/campaign/registrations"
              className="flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-purple-200 hover:bg-purple-50/50"
            >
              <div className="rounded-lg bg-orange-50 p-2 text-orange-500">
                <Users size={19} />
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Registrations
                </p>
                <p className="mt-0.5 text-xs text-gray-400">
                  View participant details
                </p>
              </div>
            </Link>

          </div>
        </div>
      </div>

    </div>
  );
}
