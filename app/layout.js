import "./globals.css";
import { Provider } from "../lib/ctx";
import Loader from "../components/Loader";
export const metadata = {
  title: "Coffee Land Hotel – Jimma",
  description: "Experience true comfort in Jimma.",
  icons: { icon: "/images/favicon-trimmed.png" },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>
          <Loader />
          {children}
        </Provider>
      </body>
    </html>
  );
}
