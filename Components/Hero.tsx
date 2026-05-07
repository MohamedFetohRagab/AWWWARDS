"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import Button from "./Button";
import VideoPreview from "./VideoPreview";
gsap.registerPlugin(ScrollTrigger);
const Hero = () => {
  const [Currentindex, setCurrentindex] = useState<number>(1);
  const [HasClicked, setHasClicked] = useState(false);
  // const [isLoading, setisLoading] = useState(true);
  const [LoadedVideos, setLoadedVideos] = useState(0);
  const TotalVid = 4;
  // const Vidref = useRef<HTMLVideoElement>(null);
  const nextVdRef = useRef<HTMLVideoElement>(null); // الـ Ref الأساسي للأنيميشن
  const upcomingVideo = (Currentindex % TotalVid) + 1;
  const isLoadingFinished = LoadedVideos >= TotalVid - 1;

  useGSAP(
    () => {
      if (HasClicked) {
        gsap.set("#next-video", { visibility: "visible" });
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => nextVdRef.current?.play(),
        });
        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [Currentindex], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      gsap.fromTo(
        "#video-frame",
        {
          // البداية: مستطيل كامل (Square)
          clipPath: "polygon(0% 0, 100% 0, 100% 100%, 0 100%)",
          borderRadius: "0 0 0 0",
        },
        {
          // النهاية: شكل الـ Polygon المشوه
          clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
          borderRadius: "0 0 40% 10%",
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: "#video-frame",
            start: "center center",
            end: "bottom center",
            scrub: true,
          },
        },
      );
    },
    { dependencies: [], revertOnUpdate: true },
  );

  const getVidSrc = (index: number) => `videos/hero-${index}.mp4`;
  const HandleMiniVdClick = () => {
    setHasClicked(true);
    setCurrentindex(upcomingVideo);
  };
  const handleVideoLoad = () => {
    setLoadedVideos((prev) => prev + 1);
  };
  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      {!isLoadingFinished && (
        <div className="flex-center absolute z-100 h-dvh w-screen overflow-hidden bg-violet-50">
          {/* https://uiverse.io/G4b413l/tidy-walrus-92 */}
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}

      <div
        id="video-frame"
        className="relative h-dvh w-screen z-10 overflow-hidden rounded-lg"
      >
        <div>
          <div className="mask-clip-path absolute-center absolute z-50 size-64 overflow-hidden cursor-pointer rounded-lg">
            <VideoPreview>
              <div
                onClick={HandleMiniVdClick}
                className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
              >
                <video
                  id="current-video"
                  src={getVidSrc(upcomingVideo)}
                  loop
                  autoPlay
                  muted
                  className="size-64 origin-center scale-150 object-cover object-center"
                  onLoadedData={handleVideoLoad}
                />
              </div>
            </VideoPreview>
          </div>

          <video
            src={getVidSrc(Currentindex)}
            id="next-video"
            ref={nextVdRef}
            loop
            muted
            autoPlay
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
          <video
            src={getVidSrc(Currentindex == 1 ? TotalVid : Currentindex - 1)}
            loop
            autoPlay
            muted
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
        </div>
        <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75 ">
          G<b>a</b>ming
        </h1>

        <div className="absolute left-0 top-0 z-40 size-full ">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100">
              redefi<b>n</b>e
            </h1>
            <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
              Enter the Metagame Layer <br /> Unleash the Play Economy
            </p>
            <Button
              id="watch-trailer"
              leftIcon={<TiLocationArrow />}
              Containerclass="bg-yellow-300 flex-center gap-1"
            >
              Watch Trailer
            </Button>
          </div>
        </div>
      </div>
      <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black ">
        G<b>a</b>ming
      </h1>
    </div>
  );
};

export default Hero;
