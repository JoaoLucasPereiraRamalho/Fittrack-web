import { PageHeader } from "@/components/layout/PageHeader";
import { PrivacySettings } from "@/features/settings";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        description="Gerencie as preferências da sua conta."
        title="Configurações"
      />
      <PrivacySettings />
    </div>
  );
}
