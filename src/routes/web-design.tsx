import { createFileRoute } from '@tanstack/react-router';
import { ServiceDetailPage } from '@/pages/ServiceDetail';
import { pageHead } from '@/content/pages';
export const Route = createFileRoute('/web-design')({
  head: () => pageHead('Author Web Design', 'Custom author websites and online sales portals designed by New York’s Best Publisher.'),
  component: () => <ServiceDetailPage slug="web-design" />,
});