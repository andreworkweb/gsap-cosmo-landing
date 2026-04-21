import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const BG: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);

    useGSAP(() => {
        if (!containerRef.current || !imageRef.current) return;

        const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=150%",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      }
    });

    tl.to(imageRef.current, {
      scale: 2,                
      ease: "power1.inOut" 
    });

  }, { scope: containerRef });

    return (
        <div ref={containerRef} className="zoom-container">
            <div className="image-wrapper">
            <img 
            ref={imageRef} 
            src="./frame1.webp"
            alt="Background"
            className="zoom-image"
            />
        </div>
        <div className="content">
        <h1>SCROLL DOWN<br />
        I'LL UPGRADE THIS PROJ</h1>
      </div>
      </div>
    );
};

export default BG;