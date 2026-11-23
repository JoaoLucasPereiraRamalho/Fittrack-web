import { PageHeader } from "@/components/layout/PageHeader";
import { MessagesScreen } from "@/features/messaging";

export default function MessagesPage() {
  return (
    <>
      <PageHeader title="Mensagens" />
      <MessagesScreen />
    </>
  );
}
