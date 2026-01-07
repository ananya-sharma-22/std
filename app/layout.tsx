import "./globals.css";

import Header from "../components/Header"
import RightPanel from "../components/RightPanel";
import LeftPanel from "../components/LeftPanel";


export const metadata = {
  title: "Virtual Studio",
  description: "Bespoke Customization Studio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
  <Header />

  <div className="app-grid">
    <aside className="left-panel">
      <LeftPanel />
    </aside>

    <main className="center-panel">
      {children}
    </main>

    <aside className="right-panel">
      <RightPanel />
    </aside>
  </div>
  </body>
  </html>
  );
}
