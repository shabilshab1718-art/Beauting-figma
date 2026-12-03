
import {
  Heart,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import skinImage from "../assets/Frame 154.png";
import flowerImage from "../assets/flower.png";
import hairImage from "../assets/Frame 154 (1).png";
import handImage from "../assets/hand.png";
import makeupImage from "../assets/Frm.png";

const services = [
  {
    title: "Skin Care",
    image: skinImage,
    bg: "#F9E3E9",
  },
  {
    title: "Hair Care",
    image: hairImage,
    bg: "#EDE6F8",
  },
  {
    title: "Makeup",
    image: makeupImage,
    bg: "#F9EBDD",
  },
  {
    title: "Nails & Care",
    image: handImage,
    bg: "#E1F0EB",
  },
  {
    title: "Bridal Beauty",
    image: null,
    bg: "#F7E2EA",
  },
  {
    title: "Spa & Wellness",
    image: flowerImage,
    bg: "#E5ECF8",
  },
];

export default function Services() {
  return (
    <section className="w-full border-y border-[#eee8e9] bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8 lg:px-0">

        {/* Header Section */}
        <div className="flex min-h-[136px] flex-col justify-center gap-5 md:flex-row md:items-center md:justify-between">

          {/* Heading */}
          <div className="w-full max-w-[423px]">
            <div className="mb-[7px] flex items-center gap-[6px]">
              <span className="h-[12px] w-[3px] rounded-full bg-[#CE4770]" />

              <p className="text-[11px] font-normal uppercase tracking-[1px] text-[#9B9295]">
                Explore by Category
              </p>
            </div>

            <h2 className="font-serif text-[32px] font-bold leading-[1.02] tracking-[-1px] text-[#382B31] sm:text-[38px] md:text-[42px]">
              Beauty Services for
              <span className="block text-[#CE4770]">
                Every You
              </span>
            </h2>
          </div>

          {/* Explore Button */}
          <button
            type="button"
            className="group flex h-[49px] w-[200px] shrink-0 items-center justify-center gap-[12px] self-start rounded-full border border-[#CE4770] bg-white px-5 text-[13px] font-medium text-[#CE4770] transition duration-300 hover:bg-[#CE4770] hover:text-white md:self-center"
          >
            Explore Services

            <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#CE4770] text-white transition group-hover:bg-white group-hover:text-[#CE4770]">
              <ArrowRight size={12} />
            </span>
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid min-h-[191px] grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-6 md:gap-0">

          {services.map((service) => (
            <div
              key={service.title}
              className="flex flex-col items-center"
            >
              {/* Service Name */}
              <h3 className="mb-[13px] whitespace-nowrap text-center text-[14px] font-medium text-[#30272C]">
                {service.title}
              </h3>

              {/* Image Circle */}
              <div
                className="flex h-[108px] w-[108px] items-center justify-center overflow-hidden rounded-full transition duration-300 hover:-translate-y-1"
                style={{ backgroundColor: service.bg }}
              >
                {service.image ? (
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-[65px] w-[65px] object-contain"
                  />
                ) : (
                  <Heart
                    size={43}
                    strokeWidth={2.3}
                    className="text-[#DB7196]"
                  />
                )}
              </div>

              {/* Explore Link */}
              <button
                type="button"
                className="mt-[13px] flex items-center gap-[5px] text-[10px] font-normal text-[#70666B] transition hover:text-[#CE4770]"
              >
                Explore services

                <span className="flex h-[13px] w-[13px] items-center justify-center rounded-full bg-[#352A30] text-white">
                  <ArrowUpRight size={9} />
                </span>
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
