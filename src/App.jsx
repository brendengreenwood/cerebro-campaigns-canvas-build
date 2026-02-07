import { useState } from "react";
import { Download, Copy, Settings, Pencil } from "lucide-react";
import campaignIcon from "@/assets/campaign-icon.svg";
import { Button } from "@/components/ui/button";
import { TopNav } from "@/components/ui/top-nav";
import {
  PageHeader,
  PageHeaderTitle,
  PageHeaderMeta,
  PageHeaderTabs,
} from "@/components/ui/page-header";
import MetricCard from "@/components/ui/metric-card";
import { DataBarGroup, DataBarRow } from "@/components/ui/data-bar";
import {
  SettingsPanel,
  SettingsSection,
  SettingsRows,
} from "@/components/ui/settings-panel";
import EditCampaignModal from "@/components/edit-campaign-modal";
import {
  CAMPAIGN,
  KPI_METRICS,
  PLATFORM_BREAKDOWN,
  BUDGET_MAX,
  GENERAL_SETTINGS,
  OPTIMIZATION_SETTINGS,
} from "@/data/campaign";

const NAV_ITEMS = ["Audience", "Campaigns", "Inventory"];
const TABS = ["Campaign Summary", "Media Plan", "Reporting", "Manage"];
const TICK_VALUES = [0, 236700, 743400, 710100, 946800, 1183500];

function formatTickLabel(value) {
  if (value === 0) return "$0";
  if (value === 1183500) return "$1,183,500.00";
  return `$${new Intl.NumberFormat("en-US").format(value)}`;
}

function formatSpend(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Campaign Summary");
  const [editModalOpen, setEditModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg-app">
      <TopNav
        navItems={NAV_ITEMS}
        activeItem="Campaigns"
        accountLabel="Pokemon + Nintendo"
        userName="Brenden"
      />

      <PageHeader>
        <PageHeaderTitle
          icon={
            <img src={campaignIcon} alt="" className="h-[38px] w-[38px]" />
          }
          title={CAMPAIGN.name}
          meta={
            <PageHeaderMeta
              items={[
                { label: "Status", value: CAMPAIGN.status },
                { label: "Package ID", value: CAMPAIGN.packageId },
                { label: "Media Analyst", value: CAMPAIGN.mediaAnalyst },
                { label: "Account Manager", value: CAMPAIGN.accountManager },
              ]}
            />
          }
          actions={
            <div className="flex items-start gap-[8px]">
              <Button className="h-[32px] w-[149px] rounded-lg border border-brand-purple-dark bg-brand-purple text-sm font-medium text-white hover:bg-brand-purple-dark">
                Approve Campaign
              </Button>
              <div className="flex gap-[4px]">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-[32px] w-[32px] rounded-lg border-brand-purple text-brand-purple hover:bg-brand-purple/5"
                >
                  <Download className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-[32px] w-[32px] rounded-lg border-brand-purple text-brand-purple hover:bg-brand-purple/5"
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-[32px] w-[32px] rounded-lg border-brand-purple text-brand-purple hover:bg-brand-purple/5"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          }
        />
        <PageHeaderTabs
          tabs={TABS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </PageHeader>

      <main className="mx-[56px] mt-[24px] flex gap-[24px]">
        <div className="flex flex-1 flex-col gap-[24px]">
          <div className="flex gap-[15px]">
            {KPI_METRICS.map((m) => (
              <MetricCard
                key={m.label}
                label={m.label}
                value={m.value}
                subtext={m.subtext}
              />
            ))}
          </div>

          <DataBarGroup title="Platform Breakdown">
            {PLATFORM_BREAKDOWN.map((p) => (
              <DataBarRow
                key={p.name}
                label={p.name}
                value={formatSpend(p.spend)}
                subtext={p.impressions}
                percentage={p.percentage}
                barFill={p.spend}
                maxValue={BUDGET_MAX}
                color={p.color}
                ticks={TICK_VALUES}
                formatTick={formatTickLabel}
              />
            ))}
          </DataBarGroup>
        </div>

        <div className="shrink-0">
          <SettingsPanel
            title="Campaign Summary"
            actions={
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditModalOpen(true)}
                className="h-[24px] w-[71px] gap-1 rounded-lg border-brand-purple px-2 text-sm font-medium text-brand-purple hover:bg-brand-purple/5"
              >
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
            }
          >
            <SettingsSection label="GENERAL SETTINGS" bordered>
              <SettingsRows rows={GENERAL_SETTINGS} />
            </SettingsSection>
            <SettingsSection label="OPTIMIZATION SETTINGS">
              <SettingsRows rows={OPTIMIZATION_SETTINGS} />
            </SettingsSection>
          </SettingsPanel>
        </div>
      </main>

      <EditCampaignModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        campaign={CAMPAIGN}
      />
    </div>
  );
}
