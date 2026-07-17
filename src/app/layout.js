import './globals.css';

export const metadata = {
  title: 'Sparkle Pro Maintenance Ltd | Clean. Care. Excel.',
  description: 'Professional cleaning and property maintenance services for homes, landlords, and businesses across Corby, Kettering and Northamptonshire.',
  keywords: 'cleaning, property maintenance, Corby, Kettering, Northamptonshire, end of tenancy, domestic cleaning, deep cleaning',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.3/css/bootstrap.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <link rel="icon" href="/img/newlogo.jpg" />
      </head>
      <body>
        {children}
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.3/js/bootstrap.bundle.min.js"
          defer
        />
      </body>
    </html>
  );
}
