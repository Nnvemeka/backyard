import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const BYDcontents = [
  {
    title: "Peg Stability",
    text: "Dynamic mint caps, pool expansion incentives, treasury buybacks, and stability pool locking maintain peg resilience and price stability",
  },
  {
    title: "Capital Efficiency",
    text: "LP collateral stays productive, maximizing capital utilization across integrated DeFi strategies",
  },
  {
    title: "Flexible Repayment",
    text: "Repay BYD to reclaim LP tokens and continue farming, or exit fully into base stablecoins via the protocol’s repay mechanisms",
  },
  {
    title: "Deflationary Pressure",
    text: "BYD supply automatically decreases upon repayments (repay = burn), reducing circulating supply and supporting long-term scarcity",
  },
];

const YARDContents = [
  {
    title: "Governance Power",
    text: "Influence protocol parameters (LTVs, fees, listings), emissions, and strategic updates through veYARD locking",
  },
  {
    title: "Boosted Rewards",
    text: " Lock YARD to access higher yields, emissions voting, bribes, and vote on adding new pools or strategies (internal launchpad)",
  },
  {
    title: "Deflationary Design",
    text: "Buybacks & burns funded by protocol revenue, auction burns, and launchpad burns reduce supply and increase scarcity",
  },
  {
    title: "Emission Control",
    text: "Annual capped emissions and veYARD-based voting ensure sustainable, long-term reward distribution and market alignment",
  },
];

const TokenDesign = () => {
  return (
    <section className="my-18 sm:my-24 md:my-36 px-6">
      <div className="max-w-5xl xl:max-w-6xl mx-auto">
        <div className="flex flex-col gap-8 md:gap-16">
          <h2 className="text-[28px] md:text-[42px] font-bold font-archivo text-[#303030]">
            Token Design
          </h2>

          <div className="flex flex-col md:flex-row  justify-between gap-20 md:gap-6 relative">
            <TokenDesignContent
              direction="left"
              contents={BYDcontents}
              title="BYD Stablecoin"
              description="BYD is an over-collateralized stable debt asset minted against
          yield-generating LP tokens, designed to unlock liquidity while your
          positions keep earning yield"
            />
            <TokenDesignContent
              direction="right"
              contents={YARDContents}
              title="YARD Token"
              description="YARD is the core governance and incentive token powering Backyard Finance, aligning incentives and driving sustainable growth across the ecosystem"
            />
            <img
              src="/tokenDesign.svg"
              alt="Token Design"
              className="absolute w-full h-auto md:w-[550px] md:h-[500px] lg:w-[480px] lg:h-[480px] object-cover lg:object-contain mt-4 md:-mt-12 top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-10"
            />
            <img
              src="/mid.svg"
              alt="mid"
              className="hidden md:block absolute w-[550px] top-[100%] -translate-y-1/2 left-1/2 -translate-x-1/2 z-0 md:z-20"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const TokenDesignContent = ({
  title,
  description,
  contents,
  direction,
}: {
  title: string;
  description: string;
  contents: { title: string; text: string }[];
  direction: "left" | "right";
}) => {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % contents.length);
  };
  return (
    <div className="flex z-20 lg:z-10 flex-col w-full md:w-[350px] lg:w-[437px] justify-between gap-6 rounded-[30px] bg-[#FBFBFC] p-8 border-1 border-[#DDDDDD]">
      <div
        className={`text-xl flex flex-col gap-2 w-full ${
          direction === "left"
            ? "items-start"
            : direction === "right"
            ? "items-end"
            : ""
        }`}
      >
        <h4 className="text-2xl md:text-xl font-extrabold text-[#303030] font-archivo w-full lg:w-[274px] xl:w-[331px]">
          {title}
        </h4>

        <p className="text-[14px] font-normal font-gilroy text-[#666666] w-full lg:w-[274px] xl:w-[331px]">
          {description}
        </p>
      </div>
      {/* Divider */}
      <div className="text-[#DDDDDD] w-full lg:w-[331px] h-[1px] bg-[#DDDDDD] mx-auto" />

      {/* Bottom Section */}
      <div className="flex items-center justify-between gap-3 w-full z-50">
        {direction === "right" && (
          <button
            onClick={handleNext}
            className="hidden md:flex w-[35px] h-[35px] z-50 cursor-pointer shrink-0 bg-[#EFEFF1] rounded-full items-center justify-center border border-[#DEDEDE]"
          >
            <img
              src="/angleRight.svg"
              alt="arrow"
              className="w-[8px] h-[14px] rotate-180"
            />
          </button>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={index + "-bottom"}
            initial={{ opacity: 0, x: direction === "left" ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction === "left" ? 50 : -50 }}
            transition={{ duration: 0.4 }}
            className="text-xl flex flex-col gap-3"
          >
            <h4 className="text-xl md:text-lg font-extrabold text-[#5D625F] font-archivo w-full lg:w-[274px] xl:w-[331px]">
              {contents[index].title}
            </h4>
            <p className="text-[14px] max-w-full lg:max-w-[331px] font-normal font-gilroy text-[#828282] w-full lg:w-[274px] xl:w-[331px]">
              {contents[index].text}
            </p>

            {/*Desktop Pagination Dots */}
            <div className="hidden md:flex gap-2 mt-4">
              {contents.map((_, i) => {
                // If direction is "right", reverse the index mapping
                const activeIndex =
                  direction === "right" ? contents.length - 1 - index : index;

                return (
                  <span
                    key={i}
                    className={`w-[15px] h-[2.14px] rounded-full ${
                      i === activeIndex ? "bg-[#5D625F]" : "bg-[#DDDDDD]"
                    }`}
                  />
                );
              })}
            </div>

            {/*Mobile Pagination Dots */}
            <div className="flex md:hidden gap-2 mt-4">
              {contents.map((_, i) => {
                return (
                  <span
                    key={i}
                    className={`w-[15px] h-[2.14px] rounded-full ${
                      i === index ? "bg-[#5D625F]" : "bg-[#DDDDDD]"
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {direction === "left" && (
          <button
            onClick={handleNext}
            className="hidden md:flex w-[35px] h-[35px] z-50 cursor-pointer shrink-0 bg-[#EFEFF1] rounded-full  items-center justify-center border border-[#DEDEDE]"
          >
            <img
              src="/angleRight.svg"
              alt="arrow"
              className="w-[8px] h-[14px]"
            />
          </button>
        )}

        <button
          onClick={handleNext}
          className="flex md:hidden w-[35px] h-[35px] z-50 cursor-pointer shrink-0 bg-[#EFEFF1] rounded-full items-center justify-center border border-[#DEDEDE]"
        >
          <img src="/angleRight.svg" alt="arrow" className="w-[8px] h-[14px]" />
        </button>
      </div>
    </div>
  );
};

export default TokenDesign;
