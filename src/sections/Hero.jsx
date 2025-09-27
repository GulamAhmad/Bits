import { Button } from "@/components/ui/button";
import LightRays from "../components/LightRays";
import PillNav from "../components/PillNav";

import ShinyText from "@/components/ShinyText";
import ClickSpark from "@/components/ClickSpark";

const Hero = () => {
  return (
    <ClickSpark
      sparkColor="#fff"
      sparkSize={10}
      sparkRadius={15}
      sparkCount={8}
      duration={400}
    >
      <div className="flex justify-center">
        <PillNav
          logo={"../letter-a.png"}
          logoAlt="Company Logo"
          items={[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
            { label: "Services", href: "/services" },
            { label: "Contact", href: "/contact" },
          ]}
          activeHref="/"
          className="custom-nav"
          ease="power2.easeOut"
          baseColor="rgba(255 255 255/0.3)"
          pillColor="#000000"
          hoveredPillTextColor="#fff"
          pillTextColor="#ffffff"
          initialLoadAnimation={true}
        />
      </div>
      <div style={{ width: "100%", height: "100vh", position: "relative" }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
        <div>
          <ShinyText
            text="Lets Explore some Animations"
            disabled={false}
            speed={3}
            className="absolute top-1/2 left-1/2 -translate-1/2 text-7xl font-bold text-center"
          />
          <div className="absolute top-2/3 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-between gap-4 mt-10">
            <Button variant={"outline"} size="lg">
              Click Me
            </Button>
            <Button variant={"outline"} size="lg">
              Explore
            </Button>
          </div>
        </div>
      </div>
    </ClickSpark>
  );
};

export default Hero;
