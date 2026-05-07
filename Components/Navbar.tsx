"use client";
import nurato from "@/public/img/logo.png";
import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import Button from "./Button";

const Navbar = () => {
  const navRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioToggle, setaudioToggle] = useState(false);
  const [isNavVisible, setisNavVisible] = useState(true);
  const [lastScrollY, setlastScrollY] = useState(0);

  const navItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];
  const toggleAudio = () => {
    setaudioToggle((prev) => !prev);
  };
  useEffect(() => {
    if (audioToggle) {
      audioRef.current?.play();
    } else audioRef.current?.pause();
  }, [audioToggle]);

  useEffect(() => {
    const handleScrollY = () => {
      const currentY = window.scrollY;
      if (currentY === 0) {
        setisNavVisible(true);
        navRef.current?.classList.remove("floating-nav");
      } else if (currentY > lastScrollY) {
        setisNavVisible(false);
        navRef.current?.classList.add("floating-nav");
      } else if (currentY < lastScrollY) {
        setisNavVisible(true);
        navRef.current?.classList.add("floating-nav");
      }
      setlastScrollY(currentY);
    };
    window.addEventListener("scroll", handleScrollY);
    return () => window.removeEventListener("scroll", handleScrollY);
  }, [lastScrollY]);
  useEffect(() => {
    gsap.to(navRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    });
  }, [isNavVisible]);

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-4 z-50 h-16 transition-all duration-700 sm:inset-x-6 rounded-md"
    >
      <nav className="flex size-full justify-between items-center p-4">
        <div className="flex  items-center gap-7">
          <Image src={nurato} width={40} alt="logo" />
          <Button
            id="product-button"
            rightIcon={<TiLocationArrow />}
            Containerclass="md:flex hidden justify-center items-center gap-1"
          >
            Product
          </Button>
        </div>
        <div className="flex h-full items-center">
          <div className="hidden sm:block">
            {navItems.map((link, id) => (
              <a
                className="nav-hover-btn"
                key={id}
                href={`#${link.toLowerCase()}`}
              >
                {link}
              </a>
            ))}
          </div>
          <button
            style={{ background: "transparent" }}
            className="ml-10 flex items-center space-x-0.5 cursor-pointer p-2.5"
            onClick={toggleAudio}
            title="Play Sound"
          >
            <audio
              src="/audio/loop.mp3"
              autoPlay
              ref={audioRef}
              className="hidden"
              loop
            />
            {[1, 2, 3, 4].map((indicator) => (
              <div
                key={indicator}
                className={`indicator-line ${audioToggle ? "active" : ""}`}
                style={{ animationDelay: `${indicator * 0.1}s` }}
              />
            ))}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
