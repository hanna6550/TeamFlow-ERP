
import {
  Users,
  BriefcaseBusiness,
  ClipboardList,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Employees",
    value: "124",
    change: "+8.2%",
    positive: true,
    icon: Users,
  },
  {
    title: "Active Projects",
    value: "12",
    change: "+2 this month",
    positive: true,
    icon: BriefcaseBusiness,
  },
  {
    title: "Pending Tasks",
    value: "38",
    change: "-5.4%",
    positive: true,
    icon: ClipboardList,
  },
  {
    title: "Monthly Revenue",
    value: "$24,500",
    change: "+12.5%",
    positive: true,
    icon: Wallet,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Here's what's happening across your organization.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Icon size={20} />
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <h2 className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </h2>

                <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                  {stat.positive ? (
                    <ArrowUpRight size={14} />
                  ) : (
                    <ArrowDownRight size={14} />
                  )}
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-xl border bg-white p-6 xl:col-span-2">
          <h2 className="font-semibold text-slate-900">
            Recent Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Latest updates from your organization.
          </p>

          <div className="mt-6 space-y-5">
            {[
              ["New employee added", "Human Resources", "10 minutes ago"],
              ["Project Alpha updated", "Project Management", "1 hour ago"],
              ["Purchase order created", "Procurement", "3 hours ago"],
              ["Invoice payment received", "Finance", "Yesterday"],
            ].map(([title, category, time]) => (
              <div
                key={title}
                className="flex items-start justify-between gap-4 border-b pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {category}
                  </p>
                </div>
                <span className="whitespace-nowrap text-xs text-slate-400">
                  {time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6">
          <h2 className="font-semibold text-slate-900">
            Quick Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your organization at a glance.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Project completion</span>
                <span className="font-medium text-slate-900">75%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-3/4 rounded-full bg-blue-600" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Task completion</span>
                <span className="font-medium text-slate-900">60%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-3/5 rounded-full bg-teal-600" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Employee attendance</span>
                <span className="font-medium text-slate-900">92%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[92%] rounded-full bg-violet-600" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
