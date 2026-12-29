
import React from "react";
import {
  FaLinkedin,
  FaGithub,
  FaGooglePlay,
} from "react-icons/fa";

const Footer = () => {
  const navigationLinks = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
  ];

  const socialLinks = [
    {
      name: "Google Play",
      icon: <FaGooglePlay />,
      link: "https://play.google.com/store/apps/details?id=com.raitech.kharchakhaata",
    },
    {
      name: "GitHub",
      icon: <FaGithub />,
      link: "https://github.com/raiTech7867",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/rahul-kumar-764763166/",
    },
  ];

  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#090c15] px-6 py-10 text-white sm:px-10 lg:px-16">

      <div className="mx-auto max-w-6xl text-center">

        {/* Brand */}
        <a
          href="#about"
          onClick={() => handleScroll("about")}
          className="text-xl font-semibold text-purple-500 transition-colors hover:text-purple-400"
        >
          Rahul Kumar
        </a>

        <p className="mt-2 text-sm text-gray-400">
          Senior Android Developer | Building Digital Experiences
        </p>

        {/* Navigation */}
        <nav
          aria-label="Footer navigation"
          className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3"
        >
          {navigationLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleScroll(item.id)}
              className="text-sm text-gray-400 transition-colors hover:text-purple-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Links */}
        <div className="mt-7 flex justify-center gap-5">

          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit my ${item.name} profile`}
              title={item.name}
              className="text-xl text-gray-400 transition-all duration-300 hover:scale-110 hover:text-purple-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded"
            >
              {item.icon}
            </a>
          ))}

        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/10 pt-6">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Rahul Kumar.
            All rights reserved.
          </p>

          <p className="mt-2 text-xs text-gray-600">
            Designed and developed with passion.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
