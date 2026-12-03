
import React from "react";

import face from "../assets/face.png";
import hair from "../assets/hair.png";
import makeup from "../assets/makeup.png";
import nail from "../assets/nail.png";
import hairsetting from "../assets/hairsetting.png";
import body from "../assets/body.png";

const services = [
  {
    id: 1,
    title: "Glow Facial",
    studio: "Glow Beauty Studio",
    price: "₹899.00",
    rating: "4.8",
    reviews: "120 reviews",
    image: face,
  },
  {
    id: 2,
    title: "Hair Styling",
    studio: "The Hair Room",
    price: "₹699.00",
    rating: "4.8",
    reviews: "100 reviews",
    image: hair,
  },
  {
    id: 3,
    title: "Party Makeup",
    studio: "Blush Beauty",
    price: "₹1,499",
    rating: "4.8",
    reviews: "100 reviews",
    image: makeup,
  },
  {
    id: 4,
    title: "Classic Manicure",
    studio: "Nail Atelier",
    price: "₹499.00",
    rating: "4.8",
    reviews: "80 reviews",
    image: nail,
  },
  {
    id: 5,
    title: "Bridal Makeup",
    studio: "Blush Beauty",
    price: "₹4,999.00",
    rating: "4.8",
    reviews: "120 reviews",
    image: hairsetting,
  },
  {
    id: 6,
    title: "Relaxing Massage",
    studio: "Glow Beauty Studio",
    price: "₹1,299.00",
    rating: "4.8",
    reviews: "120 reviews",
    image: body,
  },
];

function StoreIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 10h18l-1.5-6h-15L3 10Z" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
      
    </svg>
  );
}

function ArrowIcon() {
  return (
    <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full bg-white/25">
      <svg
        width="10"
        height="10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </span>
  );
}

function ServiceCard({ service }) {
  return (
    <article className="group flex min-h-[464px] flex-col overflow-hidden rounded-t-[24px] border border-[#f3e8eb] bg-white shadow-[0_3px_12px_rgba(80,40,50,0.025)] transition duration-300 ">

      {/* Service Image */}
      <div className="h-[250px] w-full shrink-0 overflow-hidden border-b-2 border-[#ce4770]">
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Card Details */}
      <div className="flex flex-1 flex-col px-[30px] pb-[20px] pt-[18px]">

        {/* Rating */}
        <div className="flex items-center gap-[5px] text-[11px]">
          <span className="text-[15px] text-[#f6a800]">★</span>
          <span className="text-[#766d70]">
            {service.rating} ({service.reviews})
          </span>
        </div>

        {/* Service Name */}
        <h3 className="mt-[4px] text-[16px] font-semibold text-[#30252a]">
          {service.title}
        </h3>

        {/* Studio Name */}
        <div className="mt-[5px] flex items-center gap-[7px] text-[12px] text-[#df7897]">
          <StoreIcon />
          <span>by {service.studio}</span>
        </div>

        {/* Price and Book Button */}
        <div className="mt-auto flex items-center justify-between pt-[15px]">
          <span className="text-[15px] font-semibold text-[#30252a]">
            {service.price}
          </span>

          <button
            type="button"
            className="flex items-center gap-[8px] rounded-full bg-[#ce4770] px-[17px] py-[9px] text-[11px] font-medium text-white transition hover:bg-[#b93660]"
          >
            Book Now
            <ArrowIcon />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function PopularServices() {
  return (
    <section
      id="services"
      className="w-full bg-[#fff8fa] px-5 py-[57px] sm:px-8 lg:px-10 xl:px-0"
    >
      <div className="mx-auto w-full max-w-[1201px]">

        {/* Section Header */}
        <div className="mb-[35px] flex flex-col justify-between gap-6 md:min-h-[136px] md:flex-row md:items-start">

          {/* Left Heading */}
          <div>
            <div className="mb-[9px] flex items-center gap-[6px]">
              <span className="h-[12px] w-[3px] rounded-full bg-[#ce4770]" />

              <p className="text-[10px] font-medium uppercase tracking-[1px] text-[#a69a9e]">
                Customer Favorites
              </p>
            </div>

            <h2 className="font-serif text-[34px] font-bold leading-[0.98] tracking-[-1px] text-[#30252a] sm:text-[42px]">
              Popular Beauty
              <span className="block text-[#ce4770]">
                Services
              </span>
            </h2>
          </div>

          {/* Right Description and Button */}
          <div className="flex flex-col items-start gap-[18px] md:items-end md:pt-[15px]">

            <p className="text-[12px] text-[#665b60]">
              Discover treatments you love, delivered to the comfort of your home.
            </p>

            <button
              type="button"
              className="flex items-center gap-[12px] rounded-full border border-[#ce4770] px-[17px] py-[9px] text-[11px] font-medium text-[#ce4770] transition hover:bg-[#ce4770] hover:text-white"
            >
              Explore Services

              <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full bg-[#ce4770] text-white">
                <ArrowIcon />
              </span>
            </button>
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
