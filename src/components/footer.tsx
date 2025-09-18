const Footer = () => {
  return (
    <footer className="px-6 ">
      <div className="max-w-5xl xl:max-w-6xl mx-auto relative overflow-hidden">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-0 z-20">
            <h2 className="text-[48px]/[48px] lg:text-[72px]/tight font-semibold font-archivo text-[#303030]">
              Real yield starts early
            </h2>
            <h3 className="mt-2 font-gilroy text-md md:text-xl/tight text-[#2626268C]">
              Join the whitelist. Skip the points meta. Earn YARD
            </h3>
          </div>

          <div className="mt-8 md:mt-14 flex flex-row gap-2 sm:gap-4 z-20">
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
              <img src="/arrow.svg" alt="arrow" className="w-[11px] h-[10px]" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="hidden sm:flex gap-4 items-center justify-between h:auto md:h-[102px] mt-12 z-20">
            {/* Copywrite */}
            <div className="flex gap-8 items-center ">
              <h4 className="font-gilroy text-[#313131] text-[11px]/[24px] font-semibold">
                &copy; {new Date().getFullYear()} Backyard
              </h4>

              <div className="flex gap-4 items-center text-xs/[24px] text-[#7C7C7C] font-gilroy z-20">
                <a
                  href="#"
                  className="hover:text-[#313131] transition-all duration-200"
                >
                  Terms
                </a>
                <a
                  href="#"
                  className="hover:text-[#313131] transition-all duration-200"
                >
                  Privacy Policy
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-4 items-center font-gilroy text-[13px] font-medium text-[#A9A9A9] z-20">
              <a
                href="#"
                className="hover:text-[#313131] transition-all duration-200"
              >
                Home
              </a>
              <a
                href="#"
                className="hover:text-[#313131] transition-all duration-200"
              >
                How it works
              </a>
              <a
                href="#"
                className="hover:text-[#313131] transition-all duration-200"
              >
                About
              </a>
              <a
                href="#"
                className="hover:text-[#313131] transition-all duration-200"
              >
                Token design
              </a>
              <a
                href="#"
                className="hover:text-[#313131] transition-all duration-200"
              >
                YARD
              </a>
            </div>

            {/* Socials */}
            <div className="hidden md:flex gap-4 items-center z-20">
              <a href="#">
                <img
                  src="/footerTelegram.svg"
                  alt="telegram"
                  className="w-[18px] h-[19px]"
                />
              </a>

              <a href="#">
                <img
                  src="/footerDiscord.svg"
                  alt="discord"
                  className="w-[20px] h-[15px]"
                />
              </a>

              <a href="#">
                <img
                  src="/footerX.svg"
                  alt="twitter"
                  className="w-[15px] h-[15px]"
                />
              </a>
              <a href="#">
                <img
                  src="/footerLinkedin.svg"
                  alt="linkedin"
                  className="w-[16px] h-[16px]"
                />
              </a>
            </div>
          </div>

          {/* TABLET VIEW */}
          <div className="hidden sm:flex md:hidden justify-end gap-6 items-center z-20  mb-6">
            <a href="#">
              <img
                src="/footerTelegram.svg"
                alt="telegram"
                className="w-[18px] h-[19px]"
              />
            </a>

            <a href="#">
              <img
                src="/footerDiscord.svg"
                alt="discord"
                className="w-[20px] h-[15px]"
              />
            </a>

            <a href="#">
              <img
                src="/footerX.svg"
                alt="twitter"
                className="w-[15px] h-[15px]"
              />
            </a>
            <a href="#">
              <img
                src="/footerLinkedin.svg"
                alt="linkedin"
                className="w-[16px] h-[16px]"
              />
            </a>
          </div>

          {/* MOBILE VIEW */}
          <div className="flex sm:hidden justify-between gap-6  z-20 mt-20 mb-6">
            <div className="flex flex-col gap-2">
              <h4 className="font-gilroy text-[#313131] text-[11px]/[24px] font-semibold">
                &copy; {new Date().getFullYear()} Backyard
              </h4>

              {/* Navigation */}
              <div className="flex flex-col gap-1  font-gilroy text-[13px] font-medium text-[#A9A9A9] z-20">
                <a
                  href="#"
                  className="hover:text-[#313131] transition-all duration-200"
                >
                  Home
                </a>
                <a
                  href="#"
                  className="hover:text-[#313131] transition-all duration-200"
                >
                  How it works
                </a>
                <a
                  href="#"
                  className="hover:text-[#313131] transition-all duration-200"
                >
                  About
                </a>
                <a
                  href="#"
                  className="hover:text-[#313131] transition-all duration-200"
                >
                  Token design
                </a>
                <a
                  href="#"
                  className="hover:text-[#313131] transition-all duration-200"
                >
                  YARD
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex gap-4 items-center justify-end z-20">
                <a href="#">
                  <img
                    src="/footerTelegram.svg"
                    alt="telegram"
                    className="w-[18px] h-[19px]"
                  />
                </a>

                <a href="#">
                  <img
                    src="/footerDiscord.svg"
                    alt="discord"
                    className="w-[20px] h-[15px]"
                  />
                </a>

                <a href="#">
                  <img
                    src="/footerX.svg"
                    alt="twitter"
                    className="w-[15px] h-[15px]"
                  />
                </a>
                <a href="#">
                  <img
                    src="/footerLinkedin.svg"
                    alt="linkedin"
                    className="w-[16px] h-[16px]"
                  />
                </a>
              </div>

              <div className="flex flex-col items-end gap-1 text-xs/[24px] text-[#7C7C7C] font-gilroy z-20">
                <a
                  href="#"
                  className="hover:text-[#313131] transition-all duration-200"
                >
                  Terms
                </a>
                <a
                  href="#"
                  className="hover:text-[#313131] transition-all duration-200"
                >
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
        <img
          src="/up.svg"
          alt="Background"
          className="absolute top-0 left-0 z-10"
        />
      </div>
    </footer>
  );
};

export default Footer;
