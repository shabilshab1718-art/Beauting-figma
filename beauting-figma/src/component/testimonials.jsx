
import React from "react";

import michaelImage from "../assets/mechile.png";
import danielImage from "../assets/danial.png";
import sarahImage from "../assets/sarah.png";
import oliviaImage from "../assets/oliva.jpeg";
import victorImage from "../assets/victor.jpeg";
import jamesImage from "../assets/james.jpeg";

const testimonials = [
  {
    id: 1,
    quote:
      "Booking beauty services at home has never been easier. Beautying makes self-care feel effortless.",
    name: "Michael K.",
    role: "Skincare Customer",
    image: michaelImage,
  },
  {
    id: 2,
    quote:
      "I love having so many beauty services in one place. Finding the right professional is now so simple.",
    name: "Daniel M.",
    role: "Regular Customer",
    image: danielImage,
  },
  {
    id: 3,
    quote:
      "The booking process is simple and convenient. I can choose my service and schedule anytime.",
    name: "Sarah J.",
    role: "Makeup Customer",
    image: sarahImage,
  },
  {
    id: 4,
    quote:
      "The experience fits perfectly into my busy lifestyle. Beautying brings my favorite beauty services right to my doorstep.",
    name: "Olivia R.",
    role: "Beauty Enthusiast",
    image: oliviaImage,
  },
  {
    id: 5,
    quote:
      "Finding trusted beauty professionals used to be difficult. Now I can explore multiple shops with ease.",
    name: "James C.",
    role: "Hair Care Customer",
    image: jamesImage,
  },
  {
    id: 6,
    quote:
      "The booking experience is convenient, easy to use and saves so much time.",
    name: "Victor E.",
    role: "Makeup Customer",
    image: victorImage,
  },
];

function TestimonialCard({ item }) {
  return (
    <article className="group flex h-[220px] w-[298px] shrink-0 flex-col justify-between rounded-[12px] border border-[#f0e7ea] bg-white/80 p-[22px] shadow-[0_5px_25px_rgba(70,40,50,0.04)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(70,40,50,0.10)]">

      {/* Customer Review */}
      <div>
        <span className="font-serif text-[30px] leading-none text-[#ce4770]">
          “
        </span>

        <p className="mt-[3px] text-[12px] leading-[19px] text-[#51464b]">
          {item.quote}
        </p>
      </div>

      {/* Customer Details */}
      <div className="flex items-center justify-between">

        <div>
          <h3 className="text-[11px] font-semibold text-[#30252a]">
            {item.name}
          </h3>

          <p className="mt-[3px] text-[9px] text-[#93888c]">
            {item.role}
          </p>
        </div>

        {/* Customer Image */}
        <img
          src={item.image}
          alt={item.name}
          className="h-[34px] w-[34px] rounded-full border border-[#f0e7ea] object-cover"
        />

      </div>
    </article>
  );
}

function MovingRow({ items, reverse = false }) {
  const repeatedItems = [...items, ...items];

  return (
    <div className="overflow-hidden">
      <div
        className={`testimonial-track flex w-max gap-[12px] ${
          reverse ? "testimonial-reverse" : ""
        }`}
      >
        {repeatedItems.map((item, index) => (
          <TestimonialCard
            key={`${item.id}-${index}`}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const firstRow = testimonials.slice(0, 3);
  const secondRow = testimonials.slice(3, 6);

  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden bg-white px-5 py-[55px] sm:px-8 lg:px-10"
    >
      <style>{`
        @keyframes testimonialMoveLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes testimonialMoveRight {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        .testimonial-track {
          animation: testimonialMoveLeft 45s linear infinite;
        }

        .testimonial-reverse {
          animation-name: testimonialMoveRight;
          animation-duration: 52s;
        }

        .testimonial-track:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonial-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto grid min-h-[557px] w-full max-w-[1198px] grid-cols-1 items-center gap-10 lg:grid-cols-[32%_68%] lg:gap-0">

        {/* Left Heading */}
        <div className="relative z-10 flex flex-col justify-center bg-white py-5 lg:pr-[25px]">

          <div className="mb-[10px] flex items-center gap-[6px]">
            <span className="h-[12px] w-[3px] rounded-full bg-[#ce4770]" />

            <p className="text-[10px] font-medium uppercase tracking-[1px] text-[#a69a9e]">
              Love From Our Customers
            </p>
          </div>

          <h2 className="font-serif text-[34px] font-bold leading-[1.02] tracking-[-1px] text-[#30252a] sm:text-[40px] md:text-[44px]">
            Beauty Experiences
            <span className="block font-sans text-[#ce4770]">
              Worth Sharing
            </span>
          </h2>

          <p className="mt-[15px] max-w-[350px] text-[12px] leading-[21px] text-[#665b60]">
            Discover what customers love about booking beauty
            services with Beautying.
          </p>

        </div>

        {/* Right Moving Testimonials */}
     {/* Right Moving Testimonials */}
<div className="relative flex min-w-0 flex-col justify-center gap-[12px] overflow-hidden lg:translate-x-[-5px]">

  {/* Background Blur */}
  <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#fff0f4] opacity-70 blur-[70px]" />

  {/* First Row */}
  <MovingRow items={firstRow} />

  {/* Second Row */}
  <MovingRow items={secondRow} reverse />

  {/* Left White Fade */}
  <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[65px] bg-gradient-to-r from-white via-white/80 to-transparent" />

  {/* Right White Fade */}
  <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[65px] bg-gradient-to-l from-white via-white/80 to-transparent" />

</div>

      </div>
    </section>
  );
}
