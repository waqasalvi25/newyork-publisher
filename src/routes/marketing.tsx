import { createFileRoute } from '@tanstack/react-router';
import { ServiceDetailPage } from '@/pages/ServiceDetail';
import { pageHead } from '@/content/pages';
export const Route = createFileRoute('/marketing')({
  head: () => pageHead('Book Marketing', 'Professional online book marketing, Amazon PPC, social media, and book promotion from New York’s Best Publisher.'),
  component: () => <ServiceDetailPage slug="marketing" />,
});