import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";

const WhatIsBackyard = () => {
  const contents = [
    {
      videoSrc: "/whatisbackyard1.mp4",
      number: 1,
      title: "Yield Aggregator",
      heading: "One-click yield aggregation",
      description:
        "Choose multiple stablecoin strategies, diversify in seconds, and optimize your yield without complexity",
    },
    {
      videoSrc: "/whatisbackyard2.mp4",
      number: 2,
      title: "Yield-backed Stablecoin",
      heading: "Unlock liquidity with BYD",
      description:
        "Mint BYD against your yield-generating LP tokens to stay liquid and productive at the same time",
    },
    {
      videoSrc: "/whatisbackyard3.mp4",
      number: 3,
      title: "Boost DeFi Liquidity",
      heading: "Boost protocols, earn more",
      description:
        "Your liquidity empowers DeFi — vote for pools, earn bribes, and maximize your rewards.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % contents.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [contents.length]);

  return (
    <section className="my-18 sm:my-24 md:my-36 px-6">
      <div className="max-w-5xl xl:max-w-6xl mx-auto flex flex-col gap-0 md:gap-4 lg:gap-6">
        <h2 className="text-[28px] md:text-[42px] mb-2 font-bold font-archivo text-[#303030]">
          What is Backyard?
        </h2>

        {/* Desktop view → show all */}
        <div className="hidden lg:flex justify-between md:gap-4 lg:gap-8">
          {contents.map((content) => (
            <WhatIsBackyardContent key={content.number} {...content} />
          ))}
        </div>

        {/* Mobile view → show one card only */}
        <div className="lg:hidden relative overflow-hidden">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <WhatIsBackyardContent {...contents[currentIndex]} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="lg:hidden flex gap-2 justify-start mt-4 px-8">
          {contents.map((_, i) => (
            <span
              key={i}
              className={`w-[28px] h-[4px] rounded-full transition-colors ${
                i === currentIndex ? "bg-[#5D625F]" : "bg-[#DDDDDD]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const WhatIsBackyardContent = ({
  videoSrc = "/whatisbackyard1.mp4",
  number = 1,
  title = "Yield Aggregator",
  heading = "One-click yield aggregation",
  description = "Choose multiple stablecoin strategies, diversify in seconds, and optimize your yield without complexity",
}) => {
  return (
    <div className="flex items-center flex-col md:flex-row-reverse lg:flex-col md:w-full lg:w-[310px]">
      <div className="w-full h-[179px] lg:w-[216px] bg-primary-100 rounded-lg flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-[179px] h-[179px] lg:w-full lg:h-full object-contain"
          preload="none"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col gap-4 -mt-6 sm:-mt-6 md:mt-4 lg:-mt-8">
        <div className="bg-[#F4F6F7] rounded-[45px] text-xl shadow-xs p-3 flex items-center justify-center relative">
          <span className="bg-[#2D322F] text-[#F4F6F7] text-[16px] font-semibold absolute top-1/2 -translate-y-1/2 left-3 font-archivo rounded-full w-8 h-8 flex items-center justify-center">
            {number}
          </span>
          <h4 className="text-lg font-normal text-[#303030] font-gilroy">
            {title}
          </h4>
        </div>

        <div className="bg-[#F4F6F7] rounded-[45px] text-xl shadow-xs flex flex-col gap-2 p-8">
          <h4 className="text-lg font-extrabold text-[#303030] font-archivo">
            {heading}
          </h4>

          <p className="text-[14px]/tight font-normal font-gilroy text-[#787878]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhatIsBackyard;
