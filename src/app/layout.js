import { NAZWA_GRY } from "@/data/las";
import "./globals.css";

export const metadata = {
  title: { default: NAZWA_GRY, template: `%s | ${NAZWA_GRY}` },
  description: "Edukacyjna gra o przyrodzie dla dzieci ze szkoły podstawowej.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
