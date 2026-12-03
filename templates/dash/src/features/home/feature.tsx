import { siteConfig } from "@/config/site-config";
import { ExampleTable } from "@/features/home/components/example-table";
import {
  PageContainer,
  PageContent,
  PageHeader,
  PageHeading,
  PageTitle,
} from "@ds/page-container/page-container";

export function HomeFeature() {
  return (
    <PageContainer>
      <PageHeader>
        <PageHeading>
          <PageTitle>{siteConfig.name}</PageTitle>
        </PageHeading>
      </PageHeader>
      <PageContent>
        <ExampleTable />
      </PageContent>
    </PageContainer>
  );
}
