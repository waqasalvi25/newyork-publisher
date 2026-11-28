import { createFileRoute } from '@tanstack/react-router';
import { ServiceDetailPage } from '@/pages/ServiceDetail';
import { pageHead } from '@/content/pages';
export const Route = createFileRoute('/ghostwriting')({
  head: () => pageHead('Ghostwriting', 'Custom ghostwriting services that bring your vision and voice to life with New York’s Best Publisher.'),
  component: () => <ServiceDetailPage slug="ghostwriting" />,
});