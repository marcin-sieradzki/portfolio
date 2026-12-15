import { ProjectPage, projectMetadata, projectParams } from "@/components/site/ProjectPage";
import type { ProjectId } from "@/lib/works";

export const dynamicParams = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return projectMetadata("pl", (await params).id);
}

export default async function WorkPage({ params }: { params: Promise<{ id: string }> }) {
  return <ProjectPage lang="pl" id={(await params).id as ProjectId} />;
}
