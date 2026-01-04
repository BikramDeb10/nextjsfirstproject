// import { Poppins } from "next/font/google";
// import "./globals.css";
// import Nav from "@/components/Nav";

// const poppins = Poppins({
//   subsets: ["latin"],
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
//   display: "swap",
// });

// export const metadata = {
//   title: "Travel Guide Website",
//   description: "Smart Travel Experience",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body
//         className={`${poppins.className} min-h-screen bg-black text-gray-200`}
//       >
//         <Nav />
//         <main className="pt-16">{children}</main>
//       </body>
//     </html>
//   );
// }

import { Poppins } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata = {
  title: "Travel Guide Website",
  description: "Smart Travel Experience",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.className}
        min-h-screen
        bg-white text-gray-900
        dark:bg-black dark:text-gray-200
        transition-colors duration-300`}
      >
        <Nav />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}
