
import "./globals.css";
import { metadata as siteMetadata, viewport as siteViewport, pretendard, themeConfig } from "@/config";
import { GlobalScrollbar } from "@/components/display/custom-scrollbar";
import { Toaster } from "@/components/feedback/sonner";
import { Provider } from "./provider";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scrollbar-native-hidden" suppressHydrationWarning>
      <body
        className={`scrollbar-native-hidden antialiased ${pretendard.variable}`}
        suppressHydrationWarning
      >
        <Provider themeProps={themeConfig}>
          {children}
          <GlobalScrollbar />
          <Toaster />
        </Provider>
      </body>
    </html>
  );
}
