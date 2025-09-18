import Header from "./header";

const Hero = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="px-6 lg:px-8 relative">
        <img
          src="/heroBG.svg"
          alt="Background"
          className="absolute top-0 left-0 z-10 md:block hidden"
        />

        <img
          src="/heroBG.svg"
          alt="Background"
          className="absolute top-0 left-0 z-10 w-full h-3/4 object-cover md:hidden block"
        />
        <div className="max-w-5xl xl:max-w-6xl mx-auto">
          {/* Header */}
          <Header />
          <div className="flex gap-2 flex-col md:flex-row items-startmd:items-end justify-between mt-0 md:mt-12 ">
            <div className="relative ">
              <h1 className="relative font-archivo text-6xl md:text-5xl/snug lg:text-[72px] font-semibold text-[#303030] leading-[68px] sm:leading-[80px] z-20">
                The yield-backed <br /> stablecoin protocol <br /> boosting{" "}
                <span className="inline-block items-center">
                  DeFi{" "}
                  <span className="inline-block md:hidden">
                    <img
                      src="/mobileLogo.svg"
                      alt="Logo"
                      className="w-[60px] h-[60px]"
                    />
                  </span>
                </span>{" "}
                liquidity
              </h1>

              {/* mobile overlay */}
              {/* <img
                src="/heroBG.svg"
                alt="Background"
                className="absolute bottom-0 left-0 z-10 w-full h-full object-cover md:hidden block"
              /> */}
            </div>

            <div className="hidden md:flex items-center justify-center z-20">
              <img
                src="/logo.svg"
                alt="Backyard Logo"
                className="w-[212px] h-[212px]"
              />
            </div>
          </div>
          <div>
            <h3 className="mt-2 font-gilroy text-xl text-[#2626268C]">
              Keep your yield working for you — we keep your liquidity
              accessible
            </h3>

            <div className="mt-10 md:mt-14 flex flex-row gap-2 sm:gap-4 ">
              <a
                href="#"
                className="w-full sm:w-fit md:w-[329px] bg-[#2D2D2D] text-[#F7F7F7] text-md font-archivo px-6 py-4 rounded-full text-center font-semibold transition"
              >
                Join whitelist
              </a>
              <a
                href="#"
                className="w-full sm:w-fit hidden md:flex items-center justify-center md:w-[208px] bg-[#E6E8EC] text-[#2E2E2E] text-md font-archivo px-3 py-4 rounded-full text-center font-semibold transition"
              >
                Read Docs
              </a>
              <a
                href="#"
                className="w-full sm:w-fit flex md:hidden gap-2 items-center justify-center md:w-[208px] bg-[#E6E8EC] text-[#2E2E2E] text-[16px]/[14px] font-archivo px-6 py-4 rounded-full text-center font-semibold transition"
              >
                Learn more{" "}
                <img
                  src="/arrow.svg"
                  alt="arrow"
                  className="w-[11px] h-[10px]"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
