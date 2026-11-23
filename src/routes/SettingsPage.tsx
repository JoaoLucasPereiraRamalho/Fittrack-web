import { PageHeader } from "@/components/layout/PageHeader";
import {
  AccountDeletionSection,
  DataExportSection,
  PrivacySettings,
} from "@/features/settings";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        description="Gerencie as preferências da sua conta."
        title="Configurações"
      />
      <div className="grid gap-6">
        <PrivacySettings />
        <DataExportSection />
        <AccountDeletionSection />
      </div>
    </div>
  );
}
