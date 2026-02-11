import { Inter } from "next/font/google";
import "./globals.css";
import { UserProvider } from '@/context/UserContext';
import { CropProvider } from '@/context/CropContext';
import { MarketProvider } from '@/context/MarketContext';
import { Web3Provider } from '@/components/providers/Web3Provider';

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AgriChain - Premium Agricultural Trade",
  description: "Web3 + AI powered agricultural trade platform ensuring fair pricing and transparent supply chains.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Web3Provider>
          <UserProvider>
            <CropProvider>
              <MarketProvider>
                {children}
              </MarketProvider>
            </CropProvider>
          </UserProvider>
        </Web3Provider>
      </body>
    </html>
  );
}
