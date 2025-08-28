import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useEffect } from "react"

export default function HolyGreetings() {

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    
    
  }, [])

  return (
    <>
      
    </>
  );
}
