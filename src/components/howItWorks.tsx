const HowItWorks = () => {
  return (
    <section className="my-18 sm:my-24 md:my-36 px-6">
      <div className="max-w-5xl xl:max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Card */}
          <div className="relative flex flex-col sm:flex-row md:flex-col w-full flex-1 justify-between gap-8 sm:gap-6 rounded-[30px] min-h-auto md:min-h-[277px] bg-[#292829] p-8 overflow-hidden">
            <div className="flex flex-col gap-2 text-">
              <div className="flex gap-2 items-center justify-between w-full ">
                <h2 className="text-[28px]/[32px] sm:text-[42px]/[48px] font-bold font-archivo text-white">
                  How it works
                </h2>

                <img
                  src="/play.svg"
                  alt="how it works"
                  className=" w-[40px] h-[40px] object-cover sm:hidden block"
                />
              </div>
              <p className="text-md font-gilroy font-normal text-[#787878] max-w-full md:max-w-[277px]">
                See how BYD and YARD work together to unlock yield and stability
              </p>
            </div>
            <div className="flex flex-col gap-8 items-start sm:items-end md:items-center justify-start md:justify-between w-full ">
              <div className="flex items-center gap-5 z-20">
                <a href="#">
                  <img
                    src="/telegram.svg"
                    alt="telegram"
                    className="w-[18px] h-[19px]"
                  />
                </a>
                <a href="#">
                  <img
                    src="/discord.svg"
                    alt="discord"
                    className="w-[20px] h-[15px]"
                  />
                </a>
                <a href="#">
                  <img src="/x.svg" alt="X" className="w-[15px] h-[15px]" />
                </a>

                <a href="#">
                  <img
                    src="/linkedin.svg"
                    alt="linkedin"
                    className="w-[16px] h-[16px]"
                  />
                </a>
              </div>

              <a
                href="#"
                className="z-20 w-[256px] md:w-full bg-[#E6E8EC] text-[#2E2E2E] text-md font-archivo px-6 py-4 rounded-full text-center font-semibold transition"
              >
                Join Whitelist
              </a>
            </div>

            {/* <img
              src="/howitworksBG.svg"
              alt="Background"
              className="absolute top-1/3 left-0 z-10 w-full object-cover "
            /> */}
          </div>

          <div className="relative hidden sm:flex flex-col flex-2 justify-between gap-4 rounded-[30px] min-h-[277px] bg-[#292829] p-8 overflow-hidden">
            <img
              src="/howItWorks.svg"
              alt="How it works"
              className="w-full h-[380px] object-contain z-20"
            />

            {/* <div
              className="absolute top-1/6 left-0 z-10 w-full h-full bg-repeat"
              style={{ backgroundImage: "url('/howitworksBG.svg')" }}
            ></div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
