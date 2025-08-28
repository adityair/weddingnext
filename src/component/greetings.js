import { Button } from "@mui/material";
import { useState, useEffect } from "react";
import { gsap } from "gsap";

export default function Greetings({setIsGreeting, setIsOpen} ) {
 
  
  const swipeUp = () => {
    gsap.to(".greetings", {
      yPercent: -100,
      duration: 1.3,
      ease: "power2.inOut",
      onComplete: () => {
        setIsGreeting(false);
        setIsOpen("true");
        localStorage.setItem("isOpen", "true");
      }
    });
  }

  return (
    <div className="w-screen h-screen flex flex-col justify-between items-center greetings">
      <div className="mx-auto w-full sm:w-1/2 md:w-1/2 lg:w-1/2 h-2/3 text-center flex flex-col items-center justify-center ">
        <div className="flex flex-col items-center justify-center h-full sm:py-8 md:py-6 lg:py-4 xl:py-10">
          <h4 className="text-xl cormorant-medium mb-16 sm:pt-10 md:pt-6 lg:pt-0 xl:pt-6">
            we invite you to celebrate
          </h4>
          <h1 className="text-8xl md:text-8xl great-vibes text-shadow-lg/20 tracking-wide text-bold">
            Nia
          </h1>
          <div className="text-8xl md:text-8xl great-vibes py-4 text-shadow-lg/20">
            &
          </div>
          <h1 className="text-8xl md:text-8xl great-vibes text-shadow-lg/20 pt-2 tracking-wide text-bold">
            Adit
          </h1>
          
        </div>
        {/* <h4 className="sm:text-xs md:text-sm lg:text-sm abril-regular ">on Saturday,<br></br> 29th of November 2025</h4> */}
      </div>

      <div className="flex flex-col mx-auto w-full sm:w-1/2 md:w-1/2 lg:w-1/2 h-1/3 items-center justify-center text-center ">
        <h1 className="text-xl cormorant-medium text-shadow-lg/20 tracking-wide">
          Dear,
        </h1>
        <h2 className="text-4xl cormorant-medium pt-2 text-shadow-lg/20 tracking-wide">
          Agung & Firda
        </h2>
        <h3 className="text-[12px] cormorant-medium pt-4 text-shadow-lg/20 tracking-wide">
          We apologize if there is any misspelling of name or title
        </h3>
        <div className="flex flex-col w-1/3 lg:w-1/4 h-fit items-center justify-center mt-10 ">
          <Button
            variant="outlined"
            color="white"
            onClick={swipeUp}
            className="flex flex-col mt-6 w-full lg:w-full h-fit items-center justify-center mt-6"
          >
            Open
          </Button>
        </div>
      </div>
    </div>
  );
}
