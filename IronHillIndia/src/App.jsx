import { useState } from "react";
import "./App.css";

const houses = [
  {
    name: "KANAPURA ROAD",
    image: "https://ironhillindia.com/images/live/2025/05/GTHU.png",
    link: "/kanakapura",
  },
  {
    name: "VIZAG",
    image: "https://ironhillindia.com/images/live/2025/05/LKJH.png",
    link: "/vizag",
  },
  {
    name: "VIJAYWADA",
    image: "https://ironhillindia.com/images/live/2025/05/POIU.png",
    link: "/vijaywada",
  },
  {
    name: "BENGALURU",
    image: "https://ironhillindia.com/images/live/2025/05/GTHU.png",
    link: "/bengaluru",
  },
  {
    name: "MYSURU",
    image: "https://ironhillindia.com/images/live/2025/05/SDSD.png",
    link: "/mysuru",
  },
];

function App() {
  const [index, setIndex] = useState(0);
  const prev = () =>
    setIndex((prev) => (prev - 1 + houses.length) % houses.length);
  const next = () => setIndex((next) => (next + 1) % houses.length);
  const HousesCards = ({ houses }) => (
    <a
      href={houses.link}
      className="group flex flex-col items-center text-center"
    >
      <div className="relative mb-6">
        <span className="absolute -bottom-2 -left-4 text-2xl">✦</span>
        <span className="absolute -bottom-2 -left-4 text-2xl">✺</span>
        <div className="w-44 h-44 md:w-48 rounded-full border-2  overflow-hidden">
          <img
            src={houses.image}
            alt="houses.name"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
          />
        </div>
      </div>
      .
      <h3 className="text-xl md:text-2xl font-bold tracking-[3px] uppercase">
        {houses.name}
      </h3>
    </a>
  );
}

  return (
    <section className="max-w-30 mx-auto px-5 py-16">
      <div className="hidden md:flex items-center gap-5">
        <button
          onClick={prev}
          className="text-3xl"
          aria-level="Previous houses"
        >
          &lt;
        </button>
        <div className="grid grid-col-4 gap-6 flex-1">
          {Array.from({ length: 4 }, (_, i) => (
            <HousesCards
              key={houses[(index + 1) & houses.length].name}
              houses={houses[(index + i) % houses.length]}
            />
          ))}
        </div>
        <button onClick={next} className="text-3xl" aria-label="Next houses">
          &gt;
        </button>
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:hidden">
        {houses.map((houses) => (
          <HousesCards key={houses.name} houses={houses} />
        ))}
      </div>
    </section>
  );

export default App;