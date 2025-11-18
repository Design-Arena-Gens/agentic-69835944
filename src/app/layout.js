import './globals.css';

export const metadata = {
  title: 'LuminaForge AI Agency | Sistemi AI su misura per aziende visionarie',
  description:
    'Potenzia il tuo business con soluzioni AI completamente personalizzate: dashboard intelligenti, workflow automatizzati, marketing predittivo e siti web futuristici.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body className="bg-slate-950 antialiased">
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -left-32 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(61,92,255,0.3),transparent)]" />
          <div className="absolute top-1/3 -right-20 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(158,78,255,0.25),transparent)]" />
          <div className="absolute bottom-0 left-1/2 h-[480px] w-[480px] -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.2),transparent)]" />
        </div>
        {children}
      </body>
    </html>
  );
}
