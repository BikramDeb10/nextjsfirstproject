//  ------- ata holo CSR e params babohar korar podhoti jekhane ssr componenet er kichu babohar kora jabe na KINTU AKAT  PLUS point holo ekhane sob babohar kora jabe ----------
// "use client";

// import { useParams, useRouter } from "next/navigation";

// const Page = () => {
//   const { city } = useParams();
//   const router = useRouter();

//   return (
//     <div className="p-6">
//       <button
//         onClick={() => router.push("/destination")}
//         className="cursor-pointer bg-emerald-200 py-1.5 px-6 rounded-3xl text-emerald-800 font-semibold"
//       >
//         Back
//       </button>

//       <h1 className="mt-6 text-3xl font-bold">{city} page</h1>
//     </div>
//   );
// };

// export default Page;

//  ------- ata holo SSR e params babohar korar podhoti jekhane client componenet er kichu babohar kora jabe na jemon onClick ba useState

import Link from "next/link";
import React from "react";

import indiaImage from "@/assets/india.webp";
import franceImage from "@/assets/france.jpg";
import japanImage from "@/assets/japan.webp";
import Image from "next/image";

const page = async ({ params }) => {
  const { city } = await params;

  return (
    <div className="bg-slate-900 w-[50%] h-screen">
      <div className="pt-10">
        <Link
          href={"/destination"}
          className="cursor-pointer bg-emerald-200 py-1.5 px-6 rounded-3xl text-emerald-800 font-semibold"
        >
          Back
        </Link>
      </div>
      <div className="mt-16">
        {city} page
        {city === "india" && <Image src={indiaImage} alt="indiaimage" />}
        {city === "france" && <Image src={franceImage} alt="franceimage" />}
        {city === "japan" && <Image src={japanImage} alt="japanimage" />}
      </div>
    </div>
  );
};

export default page;
