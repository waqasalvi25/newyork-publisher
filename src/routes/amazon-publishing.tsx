import { createFileRoute } from '@tanstack/react-router';
import { ServiceDetailPage } from '@/pages/ServiceDetail';
import { pageHead } from '@/content/pages';
export const Route = createFileRoute('/amazon-publishing')({
  head: () => pageHead('Amazon Publishing', 'Professional Amazon KDP publishing solutions and worldwide digital distribution from New York’s Best Publisher.'),
  component: () => <ServiceDetailPage slug="amazon-publishing" />,
});