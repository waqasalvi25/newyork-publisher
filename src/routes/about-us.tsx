import { createFileRoute } from '@tanstack/react-router';
import { AboutPage } from '@/pages/About';
import { pageHead } from '@/content/pages';
export const Route = createFileRoute('/about-us')({
  head: () => pageHead('About Us', 'Learn about New York’s Best Publisher, our mission, values, and professional publishing services.'),
  component: AboutPage,
});