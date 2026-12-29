
import React, { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);

    const menuItems = [
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'projects', label: 'Projects' },
        { id: 'education', label: 'Education' },
        { id: 'contact', label: 'Contact' },
    ];

    // Handle scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Close mobile menu on desktop resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // Close menu on Escape
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    // Handle navigation
   


const handleMenuClick = (event, sectionId) => {
    event?.preventDefault();

    const waitForMobileMenu =
        isMenuOpen && window.innerWidth < 768;

    setActiveSection(sectionId);
    setIsMenuOpen(false);

    const scrollToSection = () => {
        const section = document.getElementById(sectionId);

        if (!section) return;

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        section.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
        });
    };

    if (waitForMobileMenu) {
        window.setTimeout(scrollToSection, 300);
    } else {
        requestAnimationFrame(scrollToSection);
    }
};



    return (
        <nav
            className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 px-[7vw] lg:px-[20vw] ${isScrolled
                    ? 'bg-[#050414]/90 backdrop-blur-md shadow-md'
                    : 'bg-[#050414]/30 backdrop-blur-sm'
                }`}
        >
            <div className="text-white py-5 flex justify-between items-center">

                {/* Logo */}
                <a
                    href="#about"
                   onClick={(event) => handleMenuClick(event, "about")}
                    className="text-lg font-semibold cursor-pointer"
                >
                    <span className="text-[#8245ec]">&lt;</span>
                    <span className="text-white">Rahul</span>
                    <span className="text-[#8245ec]">/</span>
                    <span className="text-white">Kumar</span>
                    <span className="text-[#8245ec]">&gt;</span>
                </a>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex space-x-8 text-gray-300">
                    {menuItems.map((item) => (
                        <li key={item.id}>
                            <a
                                href={`#${item.id}`}
                                onClick={(event) => handleMenuClick(event, item.id)}
                                className={`transition-colors duration-200 hover:text-[#8245ec] ${activeSection === item.id
                                        ? 'text-[#8245ec]'
                                        : ''
                                    }`}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Desktop Social Icons */}
                <div className="hidden md:flex space-x-4">
                    <a
                        href="https://github.com/raiTech7867"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-[#8245ec]"
                        aria-label="GitHub"
                    >
                        <FaGithub size={24} />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/rahul-kumar-764763166/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-[#8245ec]"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin size={24} />
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    className="md:hidden flex items-center justify-center p-2 text-[#8245ec] cursor-pointer"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                >
                    {isMenuOpen ? (
                        <FiX size={28} />
                    ) : (
                        <FiMenu size={28} />
                    )}
                </button>
            </div>

            {/* Mobile Navigation */}
            <div
                id="mobile-navigation"
                className={`md:hidden absolute top-full left-0 w-full px-[7vw] transition-all duration-300 ${isMenuOpen
                        ? 'visible opacity-100 translate-y-0 pointer-events-auto'
                        : 'invisible opacity-0 -translate-y-2 pointer-events-none'
                    }`}
            >
                <div className="bg-[#050414] border border-[#8245ec]/30 backdrop-blur-xl rounded-xl shadow-xl mt-2">
                    <ul className="flex flex-col items-center gap-5 py-6 text-gray-300">

                        {menuItems.map((item) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    onClick={(event) => handleMenuClick(event, item.id)}
                                    className={`cursor-pointer transition-colors duration-200 hover:text-[#8245ec] ${activeSection === item.id
                                            ? 'text-[#8245ec]'
                                            : ''
                                        }`}
                                >
                                    {item.label}
                                </button>
                            </li>
                        ))}

                        {/* Mobile Social Icons */}
                        <li className="flex items-center gap-6 pt-2">
                            <a
                                href="https://github.com/raiTech7867"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-[#8245ec]"
                                aria-label="GitHub"
                            >
                                <FaGithub size={24} />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/rahul-kumar-764763166/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-[#8245ec]"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin size={24} />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
