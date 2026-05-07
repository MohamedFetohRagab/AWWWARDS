"use client";
import Image from "next/image";
import aboutImage from "@/public/img/about.webp";
import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import AnimatedTitle from "./AnimatedTitle";
const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({});

    gsap.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5, //بتربط الانيمشن بال السكرول يعني تفدم السكرول = تقدم النيميشن
        pin: true,
        pinSpacing: true,
        // markers: true,
      },
    });
  });
  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col gap-5 items-center">
        <h2 className="font-general text-sm uppercase md:text-[10px]">
          Welcome To zentry
        </h2>
        <AnimatedTitle
          title="Disc<b>o</b>ver the world's <br />
          largest shared <b>a</b>dventure"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p>The Game of Games begins—your life, now an epic MMORPG</p>
          <p className="text-gray-500">
            Zentry unites every player from countless games and platforms, both
            digital and physical, into a unified Play Economy
          </p>
        </div>
      </div>
      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image relative">
          <Image
            fill
            src={aboutImage}
            priority
            alt="background"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
