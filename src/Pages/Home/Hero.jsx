import hero from "../../assets/hero.png";
import years from "../../assets/25years.png";

export default function Hero() {
  return (
    <div
      class=" min-h-screen relative overflow-hidden shadow-2xl bg-gradient-to-r
from-black/80
via-black/60
to-transparent"
    >
      <img src={hero} class="absolute inset-0 w-full  h-full object-cover" />
      <div class="absolute h-full inset-0 bg-black/60">
        <div />
        <div
          data-aos="fade-in"
          class="relative top-10 z-10 max-w-7xl mx-auto px-6 sm:px-4 lg:px-8 py-40 min-h-screen flex flex-col items-center justify-center "
        >
          <h2 class="text-4xl font-semibold tracking-wider text-[#e0e1e6] sm:text-6xl text-center">
            Welcome To{" "}
            <i>
              <span class="tracking-tight text-[#A00112] font-['Ardent_CF'] font-bold italic text-5xl sm:text-7xl">
                R S S
              </span>
            </i>
          </h2>
          <p class="py-6 text-[#e0e1e6] text-sm sm:text-lg text-center">
            Cape Town's Leaders in Roller Shutter Doors
          </p>
          <div class="w-30 h-10">
            <img src={years} className="mt-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
