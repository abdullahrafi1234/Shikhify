import { SectionCard } from "@/components/ui-kit/section-card";
import { StatCard } from "@/components/ui-kit/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Wallet } from "lucide-react";

export default function DesignCheck() {
  return (
    <main className="min-h-screen space-y-6 p-8">
      <h1 className="font-display text-3xl font-bold">Welcome Back, Admin!</h1>
      <div className="grid grid-cols-2 gap-4">
        <StatCard
          label="Active Students"
          value="1,248"
          icon={Users}
          color="blue"
          href="#"
        />
        <StatCard
          label="Today's Collection"
          value="৳48,750"
          icon={Wallet}
          color="green"
          href="#"
        />
      </div>
      <SectionCard
        title="Latest Activity"
        action={<Button size="sm">Refresh</Button>}
      >
        <Badge>Verified</Badge>
      </SectionCard>
    </main>
  );
}
