import { createFileRoute } from '@tanstack/react-router';
import { ServiceDetailPage } from '@/pages/ServiceDetail';
import { pageHead } from '@/content/pages';
export const Route = createFileRoute('/ebook-writing')({
  head: () => pageHead('eBook Writing', 'Professional eBook writing, ghostwriting, and digital publishing services from New York’s Best Publisher.'),
  component: () => <ServiceDetailPage slug="ebook-writing" />,
});