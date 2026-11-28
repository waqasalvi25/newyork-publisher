import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/pages/Contact';
import { pageHead } from '@/content/pages';
export const Route = createFileRoute('/contact-us')({
  head: () => pageHead('Contact Us', 'Contact New York’s Best Publisher at +1(332)-297-8582 or info@newyorksbestpublisher.com, in Long Island City, New York.'),
  component: ContactPage,
});