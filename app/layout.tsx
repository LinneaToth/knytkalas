import type { Metadata } from "next";
import { Poppins, Bagel_Fat_One } from "next/font/google"; //fonts are downloaded at build and served from own domain -> no calls to google upon using the site, yay
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const bagelFatOne = Bagel_Fat_One({
  variable: "--font-bagel-fat-one",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Knytkalas - Your all in one potluck planner",
  description: "Easy coordination of guests and dishes",
  icons: "/graphics/logo.svg",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${bagelFatOne.variable} overscroll-y-none scroll-smooth antialiased`}
    >
      <body className="flex min-h-dvh w-full flex-col justify-between bg-[url('/graphics/bg.svg')] bg-cover bg-fixed">
        {children}
      </body>
    </html>
  );
}
