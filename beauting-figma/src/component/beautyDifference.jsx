
import React from "react";
import eyeImage from "../assets/eye.png";
import boxicons from "../assets/boxicons.svg";

const features = [
  {
    id: 1,
    title: "Trusted Professionals",
    description:
      "Find beauty providers that meet the platform's verification standards.",
  },
  {
    id: 2,
    title: "More Choices",
    description:
      "Explore services from multiple beauty shops in one place.",
  },
  {
    id: 3,
    title: "Easy Booking",
    description:
      "Choose your service, preferred time and home location with ease.",
  },
  {
    id: 4,
    title: "At-Home Comfort",
    description:
      "Enjoy your chosen beauty treatments in your own space.",
  },
];

function FeatureItem({ feature }) {
  return (
    <div className="flex min-h-[90px] items-center gap-[14px] border-b border-[#f1eaec] py-[15px] last:border-b-0">

      {/* Feature Icon */}
      <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#fff0f4]">
        <img
          src={boxicons}
          alt=""
          className="h-[17px] w-[17px] object-contain"
        />
      </div>

      {/* Feature Content */}
      <div className="flex flex-col gap-[4px]">
        <h3 className="text-[14px] font-bold text-[#30252a] sm:text-[15px]">
          {feature.title}
        </h3>

        <p className="text-[10px] leading-[16px] text-[#897e82] sm:text-[11px]">
          {feature.description}
        </p>
      </div>

    </div>
  );
}

export default function BeautyDifference() {
  return (
    <section
      id="about"
      className="w-full bg-white px-5 py-[22px] sm:px-8 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[62px]">

        {/* Left Content */}
        <div className="flex w-full flex-col justify-center">

          {/* Small Heading */}
          <div className="mb-[12px] flex items-center gap-[6px]">
            <span className="h-[12px] w-[3px] rounded-full bg-[#ce4770]" />

            <p className="text-[9px] font-medium uppercase tracking-[1px] text-[#a69a9e]">
              The Beauting Difference
            </p>
          </div>

          {/* Main Heading */}
          <h2 className="font-serif text-[36px] font-bold leading-[1.05] tracking-[-1px] text-[#30252a] sm:text-[42px] md:text-[48px] md:leading-[50px]">
            Beauty That Fits
            <span className="block font-sans text-[#ce4770]">
              Your Lifestyle
            </span>
          </h2>

          {/* Description */}
          <p className="mt-[12px] max-w-[440px] text-[11px] leading-[19px] text-[#665b60] sm:text-[12px]">
            Your favorite beauty services, personalized for you and
            delivered to your doorstep.
          </p>

          {/* Features */}
          <div className="mt-[12px] w-full">
            {features.map((feature) => (
              <FeatureItem
                key={feature.id}
                feature={feature}
              />
            ))}
          </div>

        </div>

        {/* Right Image */}
        <div className="h-[420px] w-full overflow-hidden rounded-[18px] sm:h-[520px] lg:h-[656px]">
          <img
            src={eyeImage}
            alt="Beauty treatment"
            className="h-full w-full object-cover object-center transition duration-500 hover:scale-[1.03]"
          />
        </div>

      </div>
    </section>
  );
}
