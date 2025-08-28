"use client"

import { useEffect, useState } from "react";
import Banner from "@/component/banner";
import Greetings from "@/component/greetings";
import { gsap } from "gsap";
import HolyGreetings from "@/component/holy-greetings";
import NoSSR from "@/component/no-ssr";
import Background from "@/component/background";

function HomeContent() {
  const [isGreeting, setIsGreeting] = useState(true);
  const [isOpen, setIsOpen] = useState(null);

  useEffect(() => {
    const storedIsOpen = localStorage.getItem("isOpen");
    if (storedIsOpen === "true") {
      setIsGreeting(false);
      setIsOpen("true");
    } else {
      setIsOpen("false");
    }
  }, []);

  return (  
    <>
      <div className="fixed top-0 left-0 w-full h-full z-0">
        <Background />
      </div>
      <div className="relative z-10">
        {isGreeting && isOpen === "false" ? <Greetings setIsGreeting={setIsGreeting} setIsOpen={setIsOpen} /> : <><Banner /></>}
      </div>
    </>
  );
}

export default function Home() {
  return (
    <NoSSR fallback={<div></div>}>
      <HomeContent />
    </NoSSR>
  );
}
