"use client";
import { useEffect, useState } from "react";
import styles from "@/styles/header.module.css";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Banner() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Register semua plugin yang diperlukan
    gsap.registerPlugin(ScrollTrigger, SplitText);

    // Delay untuk memastikan semua elemen ter-render dengan ukuran yang tepat
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    const splitText = new SplitText(".text", {
      type: "chars",
      linesClass: "line",
    });

    const pray = new SplitText(".arrum", {
      type: "chars",
      linesClass: "line",
    });

    const savethedate = new SplitText(".save", {
      type: "lines",
    });

    const tl = gsap.timeline({
      duration: 1,
    });

    tl.from(splitText.chars, {
      y: 100,
      opacity: 0,
      duration: 0.9,
      ease: "back.out",
      stagger: 0.04,
      onStart: () => {
        setIsVisible(true);
      },
    });

         // Animasi untuk teks doa dengan ScrollTrigger yang benar
     gsap.from(pray.chars, {
       opacity: 0.1,
       stagger: 0.04,
       scrollTrigger: {
         trigger: ".dua",
         start: "center center",
         end: "+=500px +=200px",
         scrub: 1,
         pin: ".arrum",
         pinSpacing: true,
        },
      });
      

      
      // Set posisi awal x = 0 untuk semua baris save
      gsap.set(savethedate.lines, { x: 0 });

      // Timeline untuk animasi save the date yang lengkap
      const saveTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".save",
          start: "center center",
          end: "+=1200px +=200px",
          scrub: 1,
          pin: ".save",
          pinSpacing: true,
          // markers: true,
        }
      });

      // 1. Save stacking ke atas (hanya y dan opacity, tidak menyentuh x)
      saveTimeline.from(savethedate.lines, {
        y: 50,
        opacity: 0,
        x: 0, // Pastikan x dimulai dari 0
        duration: 0.8,
        ease: "back.out(1.7)",
        stagger: {
          amount: 0.8,
          from: "start"
        }
      });

      // 2. Hanya elemen "saved" yang bergerak zigzag
      saveTimeline.to(".saved", {
        x: (index) => {
          return index % 2 === 0 ? window.innerWidth : -window.innerWidth;
        },
        duration: 3,
        ease: "power2.out"
      }); 

      // 3. dDay muncul bersamaan dengan zigzag
      saveTimeline.fromTo(".dDay", 
        {
          scale: 0.8,
          opacity: 0,
          x: 0, // Posisi tengah
          y: 0
        },
        {
          scale: 1,
          opacity: 1,
          x: 0, // Tetap di tengah
          y: 0,
          duration: 1.0,
          ease: "power2.out"
        }, "-=1.2"); // Mulai bersamaan dengan zigzag

    // Refresh ScrollTrigger setelah semua elemen ter-render
    // Ini penting karena perubahan ukuran elemen dDay mempengaruhi posisi trigger
    ScrollTrigger.refresh();

    // Cleanup function
    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <div className="body relative h-screen w-full flex mx-auto justify-center items-center overflow-hidden">
        <div className="fixed w-8 inset-y-8 left-4 flex flex-col justify-between uppercase syncopate-bold text-[18px]  ">
          <div className="md:leading-none text-center ">
            <div>N</div>
            <div>/</div>
            <div>A</div>
          </div>
          <div className="leading-none -rotate-90 text-left origin-center -translate-y-12 -translate-x-10 w-28">
            <div>Bdg</div>
          </div>
        </div>
        <div className="fixed w-8 inset-y-8 right-4 flex flex-col justify-between uppercase syncopate-bold text-[18px] dateDay ">
          <div className="md:leading-none text-center ">
            <div>29</div>
            <div>/</div>
            <div>11</div>
          </div>

          <div className="absolute whitespace-nowrap bottom-0 right-0 w-fit text-[16px] scrollDown">
            <div>Scroll Down</div>
          </div>
        </div>
        {isVisible && (
          <>
            {/* Layout Column (Stacked) - untuk tampilan awal */}
            <div className="leading-none overflow-hidden w-84 sm:w-60 md:w-80 lg:w-110 xl:w-130 text-8xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[9rem] uppercase syncopate-bold said-stacked">
              <div className="flex flex-col flex-wrap text-container">
                <div className="text text-center">she</div>
                <div className="text text-center">said</div>
                <div className="text text-center">yes!</div>
              </div>
            </div>
          </>
        )}
      </div>

             {/* Bagian kedua dengan konten yang jelas */}
       <div className="relative h-1/2 w-screen flex mx-auto justify-center items-center xl:overscroll-none dua">
        <div className="w-90 xl:w-100 h-full flex flex-col justify-center items-center py-10">
          <h1 className="text-xl leading-8 tracking-wide text-left cormorant-italic arrum">
            "Dan Diantara tanda-tanda kebesaran-Nya ialah diciptakan-Nya untukmu
            pasangan hidup dari jenismu sendiri. Supaya kamu mendapatkan
            ketenangan hati. Dan dijadikan-Nya kasih sayang diantara kamu.
            Sesungguhnya yang demikian itu menjadi tanda-tanda kebesaran-Nya
            bagi orang-orang yang berfikir"
            <br />
            <div className="leading-none font-satoshi-reg relative top-4 font-size-8 text-left">
              Qs. Ar-rum (30:21)
            </div>
          </h1>
        </div>
      </div>
      
      <div className="relative h-fit w-screen flex flex-col mx-auto justify-center items-center xl:overscroll-none syncopate-bold saveTheDate border-2 border-yellow-500">
        {/* save di depan */}
        <div className="justify-center items-center p-6 save relative z-10">
          {/* dDay di belakang */}
          <div className="dDay absolute w-screen z-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <p className="whitespace-wrap w-80 text-center mx-auto text-9xl">29 </p>
            <p className="whitespace-wrap w-80 text-center mx-auto text-7xl uppercase">nov </p>
            <p className="whitespace-wrap w-80 text-center mx-auto text-9xl">25 </p>
          </div>
          <h1 className="uppercase text-center save">
            <div className="text-7xl saved">save</div>
            <div className="text-7xl saved">save</div>
            <div className="text-7xl saved">save</div>
            <div className="text-4xl saved">the date</div>
          </h1>
        </div>
      </div>
      
      
      
      
      {/* Section Pasangan */}
      <div className="relative h-screen w-screen flex mx-auto justify-center items-center xl:overscroll-none person">
        <div className="flex flex-row border-2 border-red-500 w-full">
          <div className="theBride-img w-1/2">
            <img src="https://picsum.photos/id/237/300/400" alt="theBride" />
          </div>
          <div className="theBride-text w-1/2 flex flex-col justify-center items-center">
            <h1>The Bride</h1>
          </div>
        </div>
      </div>
    </>
  );
}
