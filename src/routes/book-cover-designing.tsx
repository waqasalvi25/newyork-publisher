import { createFileRoute } from '@tanstack/react-router';
import { ServiceDetailPage } from '@/pages/ServiceDetail';
import { pageHead } from '@/content/pages';
export const Route = createFileRoute('/book-cover-designing')({
  head: () => pageHead('Book Cover Designing', 'Creative, affordable custom book cover and interior design services from New York’s Best Publisher.'),
  component: () => <ServiceDetailPage slug="book-cover-designing" />,
});