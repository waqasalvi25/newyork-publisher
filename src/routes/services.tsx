import { createFileRoute } from '@tanstack/react-router';
import { ServicesPage } from '@/pages/Services';
import { pageHead } from '@/content/pages';
export const Route = createFileRoute('/services')({
  head: () => pageHead('Publishing Services', 'Amazon publishing, book cover designing, eBook writing, ghostwriting, marketing, and web design from New York’s Best Publisher.'),
  component: ServicesPage,
});