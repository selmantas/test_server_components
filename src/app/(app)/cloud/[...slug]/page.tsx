import { PagePlaceholder } from "@/components/PagePlaceholder";
import { pageTitle } from "@/lib/pages";

export default async function Page({ params }: PageProps<"/cloud/[...slug]">) {
  const { slug } = await params;
  return <PagePlaceholder title={pageTitle(["cloud", ...slug])} />;
}
