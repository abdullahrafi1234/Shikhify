import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

const colors = {
  blue: "bg-stat-blue",
  orange: "bg-stat-orange",
  purple: "bg-stat-purple",
  green: "bg-stat-green",
  teal: "bg-stat-teal",
  red: "bg-stat-red",
  indigo: "bg-stat-indigo",
  amber: "bg-stat-amber",
};

export function StatCard({
  label,
  value,
  icon: Icon,
  color,
  href,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: keyof typeof colors;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`${colors[color]} flex items-center gap-4 rounded-2xl p-5 text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
    >
      <Icon className="size-10 shrink-0" />
      <div className="flex-1">
        <p className="text-sm font-medium opacity-95">{label}</p>
        <p className="font-display text-3xl font-bold">{value}</p>
      </div>
      <ArrowRight className="size-5" />
    </Link>
  );
}
