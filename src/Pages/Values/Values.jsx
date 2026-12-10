import Header from "../../Components/Common Components/Header";
import Footer from "../../Components/Common Components/Footer";
import { useState } from "react";

export default function Values() {
  const [active, setActive] = useState(null);
  const values = [
    {
      name: "Unmatched Durability",
      description:
        "We manufacture and install heavy-duty roller shutters built from high-grade materials engineered to withstand harsh weather, daily wear, and forced-entry attempts—giving you long-term protection and lower lifetime maintenance costs.",
    },
    {
      name: "Fast Response Times",
      description:
        "A jammed or damaged shutter leaves your property vulnerable and disrupts business. Our rapid-response technicians arrive promptly, diagnose faults quickly, and carry essential replacement parts to restore your security with minimal downtime.",
    },
    {
      name: "True Professionalism",
      description:
        "From your initial site assessment and transparent quote to clean, compliant installation, our experienced technicians treat your premises with respect—delivering clear communication, punctuality, and workmanship you can rely on.",
    },
    {
      name: "Client Satisfaction First",
      description:
        "We tailor every solution to your exact security, access, and budget requirements. We do not consider a job finished until your shutters operate smoothly, safely, and to your complete satisfaction.",
    },
  ];

  return (
    <div class="bg-[#353535] min-h-screen">
      <Header />
      <div class="py-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div class="mb-12">
          <h1 class='text-[#e0e1e6] text-xl text-center underline " data-aos="fade-in'>
            OUR VALUES
          </h1>
          <p class="text-[#e0e1e6]/50 pt-5 text-center">
            At Roller Shutter Services, we know your security and daily
            operations depend on shutters that work without fail. Every
            installation, repair, and maintenance call is backed by four core
            commitments:
          </p>
        </div>
        <div>
          <div class="mb-10  pl-4 ">
            <div class="space-y-4">
              {values.map((value, index) => (
                <div
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  data-aos-duration="800"
                  key={index}
                  class="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => {
                      setActive(active === index ? null : index);

                      console.log("clicked");
                    }}
                    class="w-full flex justify-between items-center px-6 py-4 text-left font-semibold  bg-white transition "
                  >
                    {value.name}
                    <span class="text-[#AD0112] text-2xl">
                      {active === index ? " -" : " +"}
                    </span>
                  </button>

                  {active === index && (
                    <div class="px-6 py-5 bg-[#e0e1e6] text-gray-700 leading-relaxed border-t border-gray-200">
                      <p>{value.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
