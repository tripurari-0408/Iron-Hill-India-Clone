import "./App.css";
import { useEffect, useState } from "react";

const beerCards = [
  {
    src: "https://ironhillindia.com/images/beers_logos/afterlife_ale.png",
    alt: "beerCard1",
  },
  {
    src: "https://ironhillindia.com/images/beers_logos/lost_lager.png",
    alt: "beerCard2",
  },
  {
    src: "https://ironhillindia.com/images/beers_logos/native_secrets.png",
    alt: "beerCard3",
  },
  {
    src: "https://ironhillindia.com/images/beers_logos/season_final.png",
    alt: "beerCard4",
  },
  {
    src: "https://ironhillindia.com/images/beers_logos/sinnerman_stout.png",
    alt: "beerCard5",
  },
  {
    src: "https://ironhillindia.com/images/beers_logos/wonderland_and_wheat.png",
    alt: "beerCard6",
  },
  {
    src: "https://ironhillindia.com/images/beers_logos/sincity_cider.png",
    alt: "beerCard7",
  },
  {
    src: "https://ironhillindia.com/images/beers_logos/world_series.png",
    alt: "beerCard8",
  },
];

const handleDrinksPdfOpen = () => {
  if (drinksPdf) {
    const url = URL.createObjectURL(drinksPdf);
    window.location.href = url;
  }
};
const handleFoodPdfOpen = () => {
  if (foodPdf) {
    const url = URL.createObjectURL(foodPdf);
    window.location.href = url;
  }
};

function App() {
  const [visibleCount, setVisibleCount] = useState(() =>
    window.matchMedia("(max-width: 500px)").matches ? 4 : 1,
  );
  const [index, setIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const updateVisibleCount = () => {
      setVisibleCount(mediaQuery.matches ? 4 : 6);
      setIndex(0);
    };

    updateVisibleCount();
    mediaQuery.addEventListener("change", updateVisibleCount);
    return () => mediaQuery.removeEventListener("change", updateVisibleCount);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((currentIndex) => currentIndex + 1);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  const handleTransitionEnd = () => {
    if (index < beerCards.length) return;

    setTransitionEnabled(false);
    setIndex(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setTransitionEnabled(true));
    });
  };

  const carouselCards = [...beerCards, ...beerCards.slice(0, visibleCount)];

  return (
    <main className="w-full overflow-hidden">
      <header className="p-[clamp(0.75rem, 2vm, 1.25rem)] bg-white w-full fixed">
        <nav
          className="flex items-center justify-center flex-wrap gap-x-18 gap-y-20 p-2 max-w-[1200] m-auto"
          aria-label=""
        >
          <a
            className="hover:underline hover:decoration-orange-400"
            href="/craftbear"
          >
            CRAFT BEER
          </a>
          <a
            className="hover:underline hover:decoration-orange-400"
            href="/brew-houses"
          >
            BREW HOUSES
          </a>
          <img
            className="w-20 h-20"
            src="https://ironhillindia.com/images/iron-hill-100.png"
            alt="Logo"
          />
          <a
            className="hover:underline hover:decoration-orange-400"
            href="/aboutus"
          >
            ABOUT US
          </a>
          <a
            className="hover:underline hover:decoration-orange-400"
            href="/frenchise-enquiry"
          >
            FRENCHISE
          </a>
        </nav>
      </header>

      <div className=" flex flex-col items-center justify-center min-h-auto sm:mt-auto bg-linear-30 bg-[url('https://static.vecteezy.com/system/resources/thumbnails/071/507/844/small_2x/close-up-dark-gray-leather-texture-background-with-subtle-lighting-effects-for-design-photo.jpg')] bg-cover bg-center bg-no-repeat text-center">
        <img
          className="w-90 h-auto"
          src="https://ironhillindia.com/images/ironhill-india-logo-large.svg"
          alt="banner image"
        />
        <h2 className="m-1.5 h-12 text-white">ONE FOR ALL, ALL FOR ONE.</h2>
      </div>
      <div className="max-w-90 sm:max-w-300 m-auto p-4 text-center">
        <h1 className="m-0.5 text-4xl">BREW HOUSES</h1>
        <div className="grid sm:grid-cols-4 gap-4 ">
          <a
            className="flex flex-col items-center justify-center p-1 border-2 border-bs-0 font-semibold"
            href="https://ironhillindia.com/kanakapura-road.html"
          >
            <img
              src="https://ironhillindia.com/images/live/2025/05/GTHU.png"
              alt="kanakpura road image"
            />
            {" KANAKAPURA ROAD"}
          </a>
          <a
            className="flex flex-col items-center justify-center p-1 border-2 border-bs-0 font-semibold"
            href="https://ironhillindia.com/vizag.html"
          >
            <img
              src="https://ironhillindia.com/images/live/2025/05/LKJH.png"
              alt="vizag image"
            />
            {" VIZAG"}
          </a>
          <a
            className="flex flex-col items-center justify-center p-1 border-2 border-bs-0 font-semibold"
            href="https://ironhillindia.com/vijayawada.html"
          >
            <img
              src="https://ironhillindia.com/images/live/2025/05/POIU.png"
              alt="vijaywada image"
            />
            {" VIJAYAWADA"}
          </a>
          <a
            className="flex flex-col items-center justify-center p-1 border-2 border-bs-0 font-semibold"
            href="https://ironhillindia.com/kanakapura-road.html"
          >
            <img
              src="https://ironhillindia.com/images/live/2025/05/GTHU.png"
              alt="kanakpura road image"
            />
            {" BENGALURU"}
          </a>
          <a
            className="flex flex-col items-center justify-center p-1 border-2 border-bs-0 font-semibold"
            href="https://ironhillindia.com/bengaluru.html"
          >
            <img
              src="https://ironhillindia.com/images/live/2025/05/SDSD.png"
              alt="mysuru image"
            />
            {" MYSURU"}
          </a>
        </div>
        <a
          className="inline-block mt-2 p-1 border-2 border-solid font-semibold hover:text-white hover:bg-black sm:hidden"
          href="https://ironhillindia.com/brew-house.html"
        >
          VIEW ALL
        </a>
      </div>
      <section className="mr-8 ml-8 pb-20 pt-12 h-auto bg-[url('https://ironhillindia.com/images/largest-brew-flag.svg')] bg-cover bg-center bg-no-repeat">
        <div className="items-center justify-center flex">
          <h2 className="">200 </h2>
          <h3 className="">BREWS</h3>

          <h2 className="">400 </h2>
          <h3 className="">BEERS SOLD PER HOUR</h3>
          <img
            className=""
            src="https://ironhillindia.com/images/iron-hill-100.png"
            alt="logo"
          />
          <h2 className="">8,00,000 </h2>
          <h3 className="">CUSTOMERS SERVED</h3>
        </div>
      </section>

      <div className="flex flex-col gap-2 mr-60 ml-60 mt-30 mb-30 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
        <img
          className="mx-auto block h-50 rounded-sm sm:mx-0 sm:shrink-0"
          src="https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80"
          alt=""
        />
        <div className="space-y-2 sm:text-left m-12">
          <div className="space-y-0.5 ">
            <h2 className="text-lg text-center font-semibold text-black">
              THE IRONHILL CULTURE
            </h2>
          </div>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi,
            laudantium non! Aut nihil, deserunt praesentium dolorem aliquam
            debitis quibusdam magni a voluptate ut modi maxime qui fugiat nam
            quae expedita.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2 mr-60 ml-60 mt-30 mb-30 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
        <div className="space-y-2 sm:text-left m-12">
          <div className="space-y-0.5 ">
            <h2 className="text-lg text-center font-semibold text-black">
              THE IRONHILL EXPERIENCE
            </h2>
          </div>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi,
            laudantium non! Aut nihil, deserunt praesentium dolorem aliquam
            debitis quibusdam magni a voluptate ut modi maxime qui fugiat nam
            quae expedita.
          </p>
        </div>
        <img
          className="mx-auto block h-50 rounded-sm sm:mx-0 sm:shrink-0"
          src="https://images.pexels.com/photos/41260463/pexels-photo-41260463.jpeg"
          alt=""
        />
      </div>
      <div className="flex flex-col gap-2 mr-60 ml-60 mt-30 mb-30 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
        <img
          className="mx-auto block h-50 rounded-sm sm:mx-0 sm:shrink-0"
          src="https://images.pexels.com/photos/41752582/pexels-photo-41752582.jpeg"
          alt=""
        />
        <div className="space-y-2 sm:text-left m-12">
          <div className="space-y-0.5 ">
            <h2 className="text-lg text-center font-semibold text-black">
              THE IRONHILL CREW
            </h2>
          </div>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi,
            laudantium non! Aut nihil, deserunt praesentium dolorem aliquam
            debitis quibusdam magni a voluptate ut modi maxime qui fugiat nam
            quae expedita.
          </p>
        </div>
      </div>
      <section className="w-full h-100 border-0 rounded-lg m-8 min-h-auto sm:mt-auto bg-linear-0 bg-[url('https://images.pexels.com/photos/7001355/pexels-photo-7001355.jpeg')] bg-cover bg-center bg-no-repeat">
        <h1 className="text-center uppercase text-3xl  pt-10">beers</h1>

        <div className="overflow-hidden gap-x-20">
          <div
            className="flex"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(-${index * (100 / visibleCount)}%)`,
              transition: transitionEnabled
                ? "transform 700ms ease-in-out"
                : "none",
            }}
          >
            {carouselCards.map((beerCard, cardIndex) => (
              <div
                key={`${beerCard.alt}-${cardIndex}`}
                className="flex min-w-0 items-center justify-center"
                style={{ flex: `0 0 ${100 / visibleCount}%` }}
              >
                <img
                  className="max-w-full h-auto"
                  src={beerCard.src}
                  alt={beerCard.alt}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full h-fit text-2xl text-center text-bold text-shadow-2xs justify-center flex bg-black p-30 m-6 uppercase gap-5">
        <div className="bg-pink-300 items-center">
          <div
            className="bg-pink-300 border-3 border-orange-300 m-4"
            onClick={handleFoodPdfOpen}
          >
            <div className="m-20">food menu</div>
          </div>
        </div>
        <div className="bg-orange-300 items-center">
          <div
            className="bg-orange-300 border-3 border-pink-300 m-4"
            onClick={handleDrinksPdfOpen}
          >
            <div className="m-20">Drinks menu</div>
          </div>
        </div>
      </section>
      <section className="m-4 flex w-full h-160">
        <div className="bg-pink-200">
          <h1 className="m-20 text-4xl text-bold">Blog</h1>
          <p className="m-20 ">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt,
            debitis veritatis? Inventore soluta molestiae necessitatibus
            blanditiis!
          </p>
          <h3 className="m-20 mt-60">Coming Soon...</h3>
        </div>
        <div className="text-white bg-black">
          <h1 className="m-20 text-4xl text-bold">Rewards program</h1>
          <p className="m-20 ">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt,
            debitis veritatis? Inventore soluta molestiae necessitatibus
            blanditiis!
          </p>
          <h3 className="m-20 mt-60">Coming Soon...</h3>
        </div>
      </section>
      <section className="m-4 flex w-full h-160">
        <div className="bg-pink-200 w-full">
          <h1 className="m-20 text-4xl text-bold">Media</h1>
          <div className="gap-3 m-4 flex-col">
            <a
              className="w-1"
              href="https://economictimes.indiatimes.com/news/economy/finance/sunil-kumar-singh-appointed-new-cbdt-chairman/articleshow/137151483.cms"
            >
              <img
                src="https://images.pexels.com/photos/38748859/pexels-photo-38748859.jpeg"
                alt=""
              />
            </a>
          </div>
        </div>
        <div className="bg-black w-full p-4 flex flex-col">
          <h1 className="m-20 text-white text-4xl text-bold">Contact us</h1>
          <input className="bg-white p-3 m-4" type="text" placeholder="Name" />
          <input className="bg-white p-3 m-4" type="text" placeholder="Email" />
          <input className="bg-white p-3 m-4" type="text" placeholder="Phone" />
          <input
            className="bg-white p-10 m-4"
            type="text"
            placeholder="Message"
          />
        </div>
      </section>
      <footer class="bg-black text-white px-6 md:px-10 py-10">
        <div class="max-w-7xl mx-auto">
          <div class="flex justify-center items-center mb-8">
            <a href="/">
              <img
                src="https://ironhillindia.com/images/ironhill-logo-white-bottom.svg"
                alt="footer logo"
              />
            </a>
          </div>
          <div class="flex flex-wrap gap-60 justify-center border-white/10 pt-8">
            <a href="/" class="text-gray-400 hover:text-white transition">
              ABOUT US
            </a>
            <a href="/about" class="text-gray-400 hover:text-white transition">
              CRAFT BEER
            </a>
            <a
              href="/services"
              class="text-gray-400 hover:text-white transition"
            >
              BREW HOUSES
            </a>
            <a
              href="/contact"
              class="text-gray-400 hover:text-white transition"
            >
              FRANCHISE
            </a>
          </div>
          <div class="border-white/10 mt-8 pt-6 text-center">
            <p class="text-sm text-gray-500">© 2026 Crafted by Tripurari Kumar</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
