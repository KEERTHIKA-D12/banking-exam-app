// Root Layout — Server Component
// This wraps every page in the app with HTML shell and client providers
import '../styles/globals.css';
import Providers from './providers';

export const metadata = {
  title: 'Banking Exam Prep Portal',
  description:
    'Your personal banking exam preparation portal for IBPS PO, SBI Clerk, RRB PO, SBI PO and more.',
  keywords: 'banking exam, IBPS, SBI, RRB, mock test, question bank',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/*
        suppressHydrationWarning prevents React warnings caused by
        browser extensions that modify the DOM (like password managers)
      */}
      <body suppressHydrationWarning={true}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
