import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Cyber Tech Squad · UADB", template: "%s · Cyber Tech Squad" },
  description: "Le club de cybersécurité de l’Université Alioune Diop de Bambey.",
  icons: { icon: "/images/4324c803-a96a-4682-b1c8-ffbdf79c28e6.jpeg" },
};

const themeBootstrap = `(() => {
  let theme = null;
  try {
    const saved = localStorage.getItem("cts-theme");
    if (saved === "light" || saved === "dark") theme = saved;
  } catch {}
  if (!theme) theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className={poppins.variable}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
