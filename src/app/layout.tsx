import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DANOCO — CS2 Pro Player & Mentor",
  description:
    "Aprenda CS2 com quem jogou no nível mais alto do Brasil. Cursos diretos, práticos e aplicáveis por Daniel 'danoco' Morgado.",
  openGraph: {
    title: "DANOCO — CS2 Pro Player & Mentor",
    description:
      "Aprenda CS2 com quem jogou no nível mais alto do Brasil.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="noise-overlay min-h-full flex flex-col">{children}</body>
    </html>
  );
}
