
import React from "react";

import logo from "../assets/logo.svg";
import instagramLogo from "../assets/instalogo.svg";
import facebookLogo from "../assets/fblogo.svg";
import youtubeLogo from "../assets/ytlogo.svg";
import linkedinLogo from "../assets/inlogo.svg";

const services = [
  "Skin Care",
  "Hair Care",
  "Makeup",
  "Nails & Care",
  "Bridal Beauty",
  "Spa & Wellness",
];

const quickLinks = [
  "How It Works",
  "Beauty Partners",
  "Become a Partner",
  "About Us",
  "Contact Us",
  "FAQs",
];

function BrandIcon() {
  return (
    <div className="flex h-[40px] w-[40px] items-center justify-center">
      <img
        src={logo}
        alt="Beauting logo"
        className="h-[40px] w-[40px] object-contain"
      />
    </div>
  );
}

function FooterLinks({ title, links }) {
  return (
    <div className="flex flex-col gap-[12px]">
      <h3 className="text-[14px] font-medium text-[#ce4770]">
        {title}
      </h3>

      <ul className="flex flex-col gap-[9px]">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-[11px] text-[#51464b] transition hover:text-[#ce4770]"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const socials = [
    { name: "Instagram", image: instagramLogo },
    { name: "Facebook", image: facebookLogo },
    { name: "YouTube", image: youtubeLogo },
    { name: "LinkedIn", image: linkedinLogo },
  ];

  return (
    <footer className="w-full bg-white px-5 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-[1199px]">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 py-10 sm:py-12 md:grid-cols-[1.8fr_1fr] md:gap-12 lg:gap-16">

          {/* Left Brand Section */}
          <div className="flex flex-col">

            {/* Logo */}
            <a href="/" className="flex w-fit items-center gap-[7px]">
              <BrandIcon />

              <span className="text-[21px] font-bold tracking-[-0.8px] text-[#30252a]">
                Beauting
              </span>
            </a>

            {/* Tagline */}
            <p className="mt-[7px] text-[12px] leading-5 text-[#51464b]">
              Your favorite beauty services, delivered to your doorstep.
            </p>

            {/* Divider */}
            <div className="mt-[20px] w-full border-t border-[#eee8ea]" />

            {/* Social Media */}
            <div className="mt-[18px]">
              <h3 className="text-[20px] font-semibold text-[#30252a]">
                Stay Connected
              </h3>

              <div className="mt-[10px] flex items-center gap-[9px]">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    aria-label={social.name}
                    className="flex h-[27px] w-[27px] items-center justify-center rounded-full bg-[#fff0f4] transition duration-300 hover:-translate-y-1 hover:bg-[#ce4770]"
                  >
                    <img
                      src={social.image}
                      alt={social.name}
                      className="h-[40px] w-[30px] object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Links Section */}
          <div className="grid grid-cols-2 gap-6 sm:gap-10 md:grid-cols-2 md:gap-5 lg:gap-10">
            <FooterLinks title="Explore Services" links={services} />
            <FooterLinks title="Quick Links" links={quickLinks} />
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="border-t border-[#eee8ea]" />

        {/* Copyright Section */}
        <div className="flex flex-col items-start justify-between gap-3 py-[17px] text-[11px] text-[#51464b] sm:flex-row sm:items-center">
          <p>© 2026 Beautying. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <a href="#" className="transition hover:text-[#ce4770]">
              Privacy Policy
            </a>

            <a href="#" className="transition hover:text-[#ce4770]">
              Terms & Conditions
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
