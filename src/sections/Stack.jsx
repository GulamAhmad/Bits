import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Stack = () => {
  const containerRef = useRef(null);
  const imagesRef = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    const images = imagesRef.current;

    if (!container || images.length === 0) return;

    // Set up the pinning container
    const stackHeight = window.innerHeight * 0.8; // Height of the pinned area
    const stackTop = window.innerHeight * 0.1; // 10% from top

    images.forEach((img, index) => {
      const imageContainer = img.parentElement;

      // Set initial z-index for proper layering
      gsap.set(imageContainer, {
        zIndex: 100 + index,
      });

      // Create the pinning effect for each image
      ScrollTrigger.create({
        trigger: imageContainer,
        start: `top ${stackTop}px`,
        end: `+=${stackHeight * (images.length - index)}`,
        pin: true,
        pinSpacing: false,
        scrub: 1,
        onUpdate: () => {
          // Stack images with slight offset from bottom
          const stackOffset = index * 10; // Small offset between stacked images

          gsap.set(imageContainer, {
            y: stackOffset, // Slight vertical offset for stacking
            zIndex: 100 + index, // Higher index = higher z-index (later images on top)
          });
        },
      });

      // Add entrance animation from bottom of viewport
      gsap.fromTo(
        imageContainer,
        {
          y: window.innerHeight, // Start from bottom of viewport
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: imageContainer,
            start: "top bottom", // Start when image enters viewport from bottom
            end: `top ${stackTop}px`, // End when it reaches the pin position
            scrub: 1,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const addToRefs = (el, index) => {
    if (el) {
      imagesRef.current[index] = el;
    }
  };

  return (
    <div className="bg-black" ref={containerRef}>
      {/* Reduced spacer so images appear earlier */}
      <div className="h-32"></div>

      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          className="relative w-full my-32 flex items-start justify-center"
          style={{ zIndex: 100 + i }}
        >
          <img
            ref={(el) => addToRefs(el, i)}
            src={`/card${i + 1}.jpg`}
            alt={`Stack image ${i + 1}`}
            className="w-full max-w-xl object-cover rounded-lg shadow-2xl"
          />
        </div>
      ))}

      {/* Spacer to allow scroll after last image */}
      <div className="h-screen"></div>
    </div>
  );
};

export default Stack;
