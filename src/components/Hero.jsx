import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(SplitText);

const Hero = () => {
  const videoRef = useRef(null);

  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const heroSplit = SplitText.create(".title", { type: "words, chars" });

    const paragraphSplit = SplitText.create(".subtitle", {
      type: "lines",
    });

    heroSplit.chars.forEach((char) => {
      char.classList.add("text-gradient");
    });

    gsap.from(heroSplit.chars, {
      duration: 1.8,
      yPercent: 100,
      ease: "expo.out",
      autoAlpha: 0, // opacity 0 visibility hiddendan fade ediyoruz
      stagger: 0.1, // her biri arasi ne kadar zamanda tetkilenecegi aralik
    });

    gsap.from(paragraphSplit.lines, {
      duration: 1,
      y: 100,
      autoAlpha: 0,
      stagger: 0.1,
      delay: 1,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        scrub: true,
        start: "top top",
        end: "bottom top",
      },
    });

    tl.to(
      ".left-leaf",
      {
        y: 220,
      },
      0
    ).to(
      ".right-leaf",
      {
        y: -220,
      },
      0
    ); // 0 dedik cunku ayni anda baslasin istiyoruz

    const startValue = isMobile ? "top 50%" : "center 60%";
    const endValue = isMobile ? "120% top" : "bottom top";

    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: "video",
        start: startValue,
        end: endValue,
        scrub: true,
        pin: true,
      },
    });

    videoRef.current.onloadedmetadata = () => {
      tl1.to(videoRef.current, {
        currentTime: videoRef.current.duration,
      });
    };
  }, []);

  return (
    <>
      <section id="hero" className="noisy">
        <h1 className="title select-none">MOJITO</h1>

        <img
          src="/images/hero-left-leaf.png"
          className="left-leaf"
          alt="left-leaf"
        />

        <img
          src="/images/hero-right-leaf.png"
          className="right-leaf"
          alt="right-leaf"
        />

        <div className="body">
          <div className="content">
            <div className="space-y-5 hidden md:block">
              <p>Cool. Crispy. Classic.</p>
              <p className="subtitle">
                Sip the spirit <br />
                Summer{" "}
              </p>
              <div className="deneme w-10 h-10 bg-amber-400 "></div>
            </div>

            <div className="view-cocktails">
              <p className="subtitle">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugit
                id rerum sed architecto, esse nemo nobis maiores odio, ut quia
                sunt iusto quaerat autem doloribus ad totam at suscipit quidem.
              </p>

              <a href="#cocktails">View Cocktails</a>
            </div>
          </div>
        </div>
      </section>

      <div className="video absolute inset-0">
        <video
          src="/videos/output.mp4"
          muted
          playsInline
          preload="auto"
          ref={videoRef}
        />
      </div>
    </>
  );
};

export default Hero;
