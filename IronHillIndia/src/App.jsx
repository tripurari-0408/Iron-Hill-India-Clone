import "./App.css";

function App() {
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
      <div className="max-w-90 m-auto p-4 text-center">
        <h1 className="m-0.5 text-4xl">BREW HOUSES</h1>
        <div className="grid grid-cols-2 gap-4 md:hidden">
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

      <div class="flex flex-col gap-2 mr-60 ml-60 mt-30 mb-30 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
        <img
          class="mx-auto block h-50 rounded-sm sm:mx-0 sm:shrink-0"
          src="https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80"
          alt=""
        />
        <div class="space-y-2 sm:text-left m-12">
          <div class="space-y-0.5 ">
            <h2 class="text-lg text-center font-semibold text-black">
              THE IRONHILL CULTURE
            </h2>
          </div>
          <p class="">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi,
            laudantium non! Aut nihil, deserunt praesentium dolorem aliquam
            debitis quibusdam magni a voluptate ut modi maxime qui fugiat nam
            quae expedita.
          </p>
        </div>
      </div>
      <div class="flex flex-col gap-2 mr-60 ml-60 mt-30 mb-30 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
        <div class="space-y-2 sm:text-left m-12">
          <div class="space-y-0.5 ">
            <h2 class="text-lg text-center font-semibold text-black">
              THE IRONHILL EXPERIENCE
            </h2>
          </div>
          <p class="">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi,
            laudantium non! Aut nihil, deserunt praesentium dolorem aliquam
            debitis quibusdam magni a voluptate ut modi maxime qui fugiat nam
            quae expedita.
          </p>
        </div>
        <img
          class="mx-auto block h-50 rounded-sm sm:mx-0 sm:shrink-0"
          src="https://images.pexels.com/photos/41260463/pexels-photo-41260463.jpeg"
          alt=""
        />
      </div>
      <div class="flex flex-col gap-2 mr-60 ml-60 mt-30 mb-30 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
        <img
          class="mx-auto block h-50 rounded-sm sm:mx-0 sm:shrink-0"
          src="https://images.pexels.com/photos/41752582/pexels-photo-41752582.jpeg"
          alt=""
        />
        <div class="space-y-2 sm:text-left m-12">
          <div class="space-y-0.5 ">
            <h2 class="text-lg text-center font-semibold text-black">
              THE IRONHILL CREW
            </h2>
          </div>
          <p class="">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi,
            laudantium non! Aut nihil, deserunt praesentium dolorem aliquam
            debitis quibusdam magni a voluptate ut modi maxime qui fugiat nam
            quae expedita.
          </p>
        </div>
      </div>
    </main>
  );
}

export default App;
