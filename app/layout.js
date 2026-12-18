import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { WhatsAppContact } from '@/components/ContactActions';
import { site } from '@/lib/content';

export const metadata = {
  title: { default: `${site.name} | Yathui, Machakos`, template: `%s | ${site.name}` },
  description:
    'An interdenominational group of preachers in Yathui Division, Machakos County, united to serve one God, support one another and serve the community.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppContact />
      </body>
    </html>
  );
}
