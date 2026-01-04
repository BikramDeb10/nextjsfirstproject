"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

const destinations = [
  {
    id: 1,
    name: "India",
    image:
      "https://cdn.britannica.com/38/189838-050-83C7395E/India-War-Memorial-arch-New-Delhi-Sir.jpg",
    description:
      "A land of rich culture, heritage, spirituality, and diverse landscapes.",
  },
  {
    id: 2,
    name: "France",
    image:
      "https://thumbs.dreamstime.com/b/paris-eiffel-tower-river-seine-sunset-france-one-most-iconic-landmarks-107376702.jpg",
    description:
      "Experience romance, art, fashion, and iconic landmarks like Eiffel Tower.",
  },
  {
    id: 3,
    name: "Japan",
    image:
      "https://www.celebritycruises.com/blog/content/uploads/2021/03/what-is-japan-known-for-mt-fuji-hero-1920x890.jpg",
    description:
      "A perfect blend of tradition and modern technology with stunning nature.",
  },
];

const Page = () => {
  const navigate = useRouter();

  return (
    <section className="min-h-screen bg-linear-to-br from-emerald-700 to-emerald-50 dark:from-slate-900 dark:to-slate-800 px-6 py-16">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Choose Your Destination
        </h1>
        <p className="mt-4 dark:text-slate-400">
          Discover beautiful places around the world and plan your next
          unforgettable journey.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {destinations.map((item) => (
          <div
            key={item.id}
            className="group rounded-2xl overflow-hidden dark:bg-slate-900/70 bg-slate-950 border border-white/10 shadow-lg hover:shadow-2xl transition duration-300"
          >
            {/* Image */}
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-white">{item.name}</h2>
              <p className="mt-2 text-slate-400 text-sm">{item.description}</p>

              <button
                onClick={() =>
                  navigate.push(`/destination/${item.name.toLocaleLowerCase()}`)
                }
                className="mt-5 cursor-pointer inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-200 transition"
              >
                Explore Now →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Page;
