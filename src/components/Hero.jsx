import "boxicons/css/boxicons.min.css";
import Spline from "@splinetool/react-spline";

const Hero = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)]">
      <div
        data-aos="fade-right"
        data-aos-offset="300"
        data-aos-easing="ease-in-sine"
        className="max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[60%] lg:mt-0"
      >
        <div className="relative w-[95%] sm:w-48 h-10 bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4) rounded-full">
          <div className="absolute inset-[3px] bg-black flex items-center justify-center rounded-full gap-1">
            <i class="bx bx-diamond"></i> INTRODUCING
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider my-6 font-semibold">
          EMAIL FOR
          <br />
          DEVELOPERS
        </h1>

        <p className="text-base sm:text-lg tracking-wider max-w-[25rem] lg:max-w-[30rem]">
          the best way to react uumans instead of spam folders, dlever
          transaction and marketing emails at scale
        </p>

        <div className="flex gap-4 mt-12">
          <a
            className="border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded-full tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] font-semibold sm:text-lg text-sm "
            href="#"
          >
            Documentation <i class="bx bx-link-external"></i>
          </a>

          <a
            className="border border-[#2a2a2a] py-2 sm:py-3 px-8 sm:px-10 rounded-full tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] font-semibold sm:text-lg text-sm bg-gray-300 text-black hover:text-white"
            href="#"
          >
            Get Started <i class="bx bx-link-external"></i>
          </a>
        </div>
      </div>

      <Spline
        data-aos="fade-zoom-in"
        data-aos-easing="ease-in-back"
        data-aos-delay="300"
        data-aos-offset="0"
        data-aos-duration="3000"
        className="absolute lg:top-0 top-[-20%] bottom-0 lg:left-[25%] sm:left-[2%] h-full"
        scene="https://prod.spline.design/cQigBbZ50iNLE5O8/scene.splinecode"
      />
    </main>
  );
};
export default Hero;
