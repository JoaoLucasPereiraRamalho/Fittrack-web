import { PageHeader } from "@/components/layout/PageHeader";
import { VideosScreen } from "@/features/videos";

export default function VideosPage() {
  return (
    <>
      <PageHeader
        description="Vídeos de técnica que os alunos enviaram para você analisar."
        title="Vídeos"
      />
      <VideosScreen />
    </>
  );
}
