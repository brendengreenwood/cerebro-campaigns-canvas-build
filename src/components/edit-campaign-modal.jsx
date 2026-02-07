import { useState } from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Button } from "@/components/ui/button";
import {
  InputText,
  InputSelect,
  InputCurrency,
  InputDate,
  InputToggle,
  FormSection,
} from "@/components/ui/form-controls";
import { useToast } from "@/components/ui/toast";
import {
  GoogleAdManagerIcon,
  TradeDeskIcon,
  DV360Icon,
  XandrIcon,
} from "@/components/ui/ad-server-icons";

const ELEVATION_2 =
  "0px 0px 0px 1px rgba(51,51,51,0.04), 0px 4px 8px 0px rgba(0,0,0,0.08), 0px 2px 4px -2px rgba(0,0,0,0.16)";

const MODAL_TABS = ["General Settings", "Optimization Settings"];

function GeneralSettingsTab({ formData, setField }) {
  return (
    <div className="flex flex-col gap-[24px] p-[24px]">
      <InputText
        label="Campaign Name:"
        value={formData.campaignName}
        onChange={(v) => setField("campaignName", v)}
        className="w-full"
      />

      <div className="flex gap-[24px]">
        <InputSelect
          label="Campaign Type:"
          value={formData.campaignType}
          options={["IO Based/National", "Self-Service", "Programmatic"]}
          onChange={(v) => setField("campaignType", v)}
          className="flex-1"
        />
        <InputSelect
          label="Objective:"
          value={formData.objective}
          options={["Conversions", "Awareness", "Consideration"]}
          onChange={(v) => setField("objective", v)}
          className="flex-1"
        />
        <InputSelect
          label="Advertiser:"
          value={formData.advertiser}
          options={[formData.advertiser]}
          disabled
          className="flex-1"
        />
      </div>

      <FormSection title="BRAND">
        <div className="flex gap-[24px]">
          <div className="flex w-[304px] shrink-0 flex-col gap-[8px]">
            <InputToggle
              label="Brand is REQUIRED"
              checked={formData.brandRequired}
              onChange={(v) => setField("brandRequired", v)}
            />
            <p className="ml-[36px] text-sm leading-[21px] text-font-subdued">
              For reporting on Brands sold at Target or TCIN structured
              campaigns
            </p>
          </div>
          <InputSelect
            label="Select Brand(s):"
            value=""
            options={[]}
            hint="Tip: Paste brands in a semicolon separated list."
            className="flex-1"
          />
        </div>
      </FormSection>

      <FormSection title="LICENSED ITEMS">
        <div className="flex flex-col gap-[8px]">
          <InputToggle
            label="Licensed Items are NOT INCLUDED"
            checked={formData.licensedItemsExcluded}
            onChange={(v) => setField("licensedItemsExcluded", v)}
          />
          <p className="ml-[36px] text-sm leading-[21px] text-font-subdued">
            Enable for campaigns with licensed brands. Item TCINs are required
            under the Brand/Items tab.
          </p>
        </div>
      </FormSection>

      <div className="flex gap-[24px]">
        <InputSelect
          label="Category:"
          value={formData.category}
          options={["Grocery", "Beauty", "Household", "Electronics"]}
          onChange={(v) => setField("category", v)}
          className="flex-1"
        />
        <InputSelect
          label="Rate Card Tier:"
          value={formData.rateCardTier}
          options={["Orange", "Red", "Blue", "Green"]}
          onChange={(v) => setField("rateCardTier", v)}
          className="flex-1"
        />
        <InputCurrency
          label="Budget:"
          value={formData.budget}
          onChange={(v) => setField("budget", v)}
          clearable
          className="flex-1"
        />
      </div>

      <div className="flex gap-[24px]">
        <InputDate
          label="Start Date:"
          value={formData.startDate}
          onChange={(v) => setField("startDate", v)}
          className="w-[158px]"
        />
        <InputDate
          label="End Date:"
          value={formData.endDate}
          onChange={(v) => setField("endDate", v)}
          className="w-[158px]"
        />
        <InputSelect
          label="Account Manager:"
          value={formData.accountManager}
          options={[
            "Paige Shank",
            "Jordan Miller",
            "Alex Chen",
            "Taylor Brooks",
            "Morgan Davis",
            "Riley Thompson",
            "Casey Williams",
          ]}
          onChange={(v) => setField("accountManager", v)}
          className="flex-1"
        />
        <InputSelect
          label="Media Analyst:"
          value={formData.mediaAnalyst}
          options={[formData.mediaAnalyst]}
          disabled
          className="flex-1"
        />
      </div>
    </div>
  );
}

function OptimizationSettingsTab({ formData, setField }) {
  return (
    <div className="flex flex-col gap-[32px] p-[24px]">
      <FormSection title="TARGET.COM">
        <div className="flex gap-[24px]">
          <InputSelect
            label="Optimization Eligibility:"
            value={formData.targetOptEligibility}
            options={["Eligible", "Not Eligible"]}
            onChange={(v) => setField("targetOptEligibility", v)}
            className="flex-1"
          />
          <InputSelect
            label="Auto Approval Exclusion Reason:"
            value={formData.targetAutoApproval}
            options={["Do Not Exclude", "Exclude"]}
            onChange={(v) => setField("targetAutoApproval", v)}
            className="flex-1"
          />
        </div>
      </FormSection>

      <FormSection title="BULLSEYE">
        <div className="flex gap-[24px]">
          <InputSelect
            label="Optimization Eligibility:"
            value={formData.bullseyeOptEligibility}
            options={["Eligible", "Not Eligible"]}
            onChange={(v) => setField("bullseyeOptEligibility", v)}
            className="flex-1"
          />
          <InputSelect
            label="Auto Approval Exclusion Reason:"
            value={formData.bullseyeAutoApproval}
            options={["Do Not Exclude", "Exclude"]}
            onChange={(v) => setField("bullseyeAutoApproval", v)}
            className="flex-1"
          />
        </div>
      </FormSection>
    </div>
  );
}

export default function EditCampaignModal({ open, onOpenChange, campaign }) {
  const { addToast, updateToast } = useToast();
  const [activeTab, setActiveTab] = useState(MODAL_TABS[0]);
  const [formData, setFormData] = useState({
    campaignName: campaign?.name || "",
    campaignType: "IO Based/National",
    objective: "Conversions",
    advertiser: "Hershey's",
    brandRequired: true,
    licensedItemsExcluded: true,
    category: "Grocery",
    rateCardTier: "Orange",
    budget: "1,183,500.00",
    startDate: "09/10/2023",
    endDate: "10/31/2023",
    accountManager: campaign?.accountManager || "Paige Shank",
    mediaAnalyst: campaign?.mediaAnalyst || "Shreya Sawleshwarkar",
    targetOptEligibility: "Eligible",
    targetAutoApproval: "Do Not Exclude",
    bullseyeOptEligibility: "Eligible",
    bullseyeAutoApproval: "Do Not Exclude",
  });

  const setField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const AD_SERVERS = [
    { name: "Google Ad Manager", icon: GoogleAdManagerIcon, syncTime: 1800 },
    { name: "The Trade Desk", icon: TradeDeskIcon, syncTime: 2400 },
    { name: "DV360", icon: DV360Icon, syncTime: 1400 },
    { name: "Xandr", icon: XandrIcon, syncTime: 2000 },
  ];

  function handleSaveAndSync() {
    onOpenChange(false);

    const saveId = addToast({ message: "Saving campaign settings...", type: "loading" });

    setTimeout(() => {
      updateToast(saveId, { message: "Campaign settings saved", type: "success", duration: 3000 });

      AD_SERVERS.forEach((server, i) => {
        const syncId = addToast({
          message: `Syncing to ${server.name}...`,
          type: "loading",
          enterDelay: i * 80,
        });

        setTimeout(() => {
          updateToast(syncId, {
            message: `Synced to ${server.name}`,
            type: "success",
            duration: 3000,
          });
        }, server.syncTime);
      });
    }, 1500);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="bg-black/80" />
        <DialogPrimitive.Content
          className="fixed top-[50%] left-[50%] z-50 w-[1080px] translate-x-[-50%] translate-y-[-50%] outline-none"
          style={{ boxShadow: ELEVATION_2 }}
        >
          <div className="flex flex-col rounded-lg bg-white">
            {/* Header */}
            <div className="flex items-center justify-between p-[24px]">
              <h2 className="text-[24px] font-bold leading-[30px] text-font-default">
                Edit Campaign Settings
              </h2>
              <DialogPrimitive.Close className="flex h-[20px] w-[20px] items-center justify-center text-font-default hover:text-font-subdued">
                <X className="h-[13px] w-[13px]" />
              </DialogPrimitive.Close>
            </div>

            {/* Tabs */}
            <div className="border-y border-border-base">
              <div className="flex h-[32px]">
                {MODAL_TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex items-center px-[24px] text-sm font-medium leading-[21px] ${
                      tab === activeTab
                        ? "border-b-2 border-brand-purple-light text-brand-purple"
                        : "text-font-subdued hover:text-font-default"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="h-[675px] overflow-y-auto">
              {activeTab === "General Settings" ? (
                <GeneralSettingsTab formData={formData} setField={setField} />
              ) : (
                <OptimizationSettingsTab
                  formData={formData}
                  setField={setField}
                />
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-[8px] border-t border-border-base p-[24px]">
              <DialogPrimitive.Close asChild>
                <Button
                  variant="outline"
                  className="h-[32px] rounded-lg border-brand-purple px-3 text-sm font-medium text-brand-purple hover:bg-brand-purple/5"
                >
                  Cancel
                </Button>
              </DialogPrimitive.Close>
              <Button
                onClick={handleSaveAndSync}
                className="h-[32px] rounded-lg border border-brand-purple-dark bg-brand-purple px-3 text-sm font-medium text-white hover:bg-brand-purple-dark"
              >
                Save & Sync to Ad Server
              </Button>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
