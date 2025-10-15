import { Inter, PT_Sans_Caption } from "next/font/google";
import { Header } from "./header";
import { Footer } from "./footer";

type LayoutProps = {
  children: React.ReactNode;
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});
const ptSansCaption = PT_Sans_Caption({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-sans",
  display: "swap",
});

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div
      className={`${ptSansCaption.variable} ${inter.className} relative min-h-screen flex flex-col bg-gray-700 font-inter`}
    >
      <Header />
      <main className="flex-1 flex flex-col mt-10 mb-12">{children}</main>
      <Footer />
    </div>
  );
};
