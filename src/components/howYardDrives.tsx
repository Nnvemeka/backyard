import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const howYardDrivesContents = [
  // Row 1
  {
    title: "Borrowing fuels the system",
    text: "Choose multiple stablecoin strategies, diversify in seconds, and optimize your yield without complexity",
    width: "408px",
    hasImage: true,
    hasImagePosition: "top",
    boldTitle: true,
    isFirstOrSecond: true,
  },
  {
    title: "Revenue drives value",
    text: "Fees from BYD usage fund the protocol treasury",
    width: "259px",
    isFirstOrSecond: true,
  },
  {
    title: "YARD gets burned",
    text: "Treasury revenue is used to buy and burn YARD, reducing supply",
    width: "274px",
    isLast: true,
  },

  // Row 2
  {
    title: "Scarcity boosts demand",
    text: "Fewer tokens + protocol utility (veYARD) = increased YARD demand",
    width: "315px",
  },
  {
    title: "Governance controls emissions",
    text: "Choose multiple stablecoin strategies, diversify in seconds, and optimize your yield without complexity",
    width: "345px",
  },
  {
    title: "Incentives grow liquidity",
    text: "Emissions drive TVL, attracting more borrowers.",
    width: "279px",
  },
];

const HowYardDrives = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % howYardDrivesContents.length);
  };

  return (
    <section className="my-24 px-6">
      <div className="max-w-5xl xl:max-w-6xl mx-auto">
        <div className="flex flex-col gap-3 sm:gap-8">
          <div className="flex flex-col gap-0">
            <h2 className="text-[28px]/tight md:text-[42px]/tight font-bold font-archivo text-[#303030]">
              How YARD Drives Everything
            </h2>
            <h3 className="mt-2 font-gilroy text-md md:text-xl/tight text-[#2626268C]">
              A self-reinforcing incentive loop that drives liquidity, boosts
              yield, and amplifies governance power
            </h3>
          </div>

          {/* Desktop view → show all */}
          <div className="hidden md:flex flex-col relative">
            <div className="flex  2xl:justify-between gap-4">
              <HowYardDrivesCard
                title="Borrowing fuels the system"
                text="Choose multiple stablecoin strategies, diversify in seconds, and
                optimize your yield without complexity"
                width="408px"
                hasImage
                hasImagePosition="top"
                boldTitle
                isFirstOrSecond
              />
              <HowYardDrivesCard
                title="Revenue drives value"
                text="Fees from BYD usage fund the protocol treasury"
                width="259px"
                isFirstOrSecond
              />
              <HowYardDrivesCard
                title="YARD gets burned"
                text="Treasury revenue is used to buy and burn YARD, reducing supply"
                width="274px"
                isLast
              />
            </div>
            <div className="flex 2xl:justify-between gap-4">
              <HowYardDrivesCard
                title="Scarcity boosts demand"
                text="Fewer tokens + protocol utility (veYARD) = increased YARD demand"
                width="315px"
              />
              <HowYardDrivesCard
                title="Governance controls emissions"
                text="Choose multiple stablecoin strategies, diversify in seconds, and optimize your yield without complexity"
                width="345px"
              />
              <HowYardDrivesCard
                title="Incentives grow liquidity"
                text="Emissions drive TVL, attracting more borrowers."
                width="279px"
              />
            </div>
          </div>

          {/* Mobile view → show one card only */}
          <div className="md:hidden relative overflow-hidden">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <HowYardDrivesCard
                  {...howYardDrivesContents[currentIndex]}
                  width="100%"
                  currentIndex={currentIndex}
                  contents={howYardDrivesContents}
                  handleNext={handleNext}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HowYardDrivesCard = ({
  title,
  text,
  width,
  hasImage,
  hasImagePosition,
  boldTitle,
  isFirstOrSecond,
  isLast,
  contents,
  currentIndex,
  handleNext,
}: {
  title: string;
  text: string;
  width?: string;
  boldTitle?: boolean;
  hasImage?: boolean;
  hasImagePosition?: string;
  isFirstOrSecond?: boolean;
  isLast?: boolean;
  currentIndex?: number;
  contents?: any[];
  handleNext?: () => void;
}) => {
  return (
    <div
      style={{ "--w": width } as React.CSSProperties}
      className="relative pt-4 pb-6 [width:var(--w)] xl:[width:calc(var(--w)+55px)]"
    >
      {/* Card itself */}
      <div
        className={`relative bg-[#FBFBFC] rounded-[31px] text-xl shadow-xs flex flex-col gap-2 p-6 h-auto sm:h-[151px] lg:h-[139px] overflow-hidden`}
      >
        <h4
          className={`text-lg/tight font-extrabold ${
            boldTitle ? "text-[#454A47]" : "text-[#7E7E7E]"
          } font-archivo`}
        >
          {title}
        </h4>

        <p className="text-[14px] font-normal font-gilroy text-[#787878] mb-4 sm:mb-0">
          {text}
        </p>

        {/* Indicators */}
        <div className="md:hidden flex gap-2 justify-start mt-auto">
          {contents?.map((_, i) => (
            <span
              key={i}
              className={`w-[15px] h-[2.14px] rounded-full transition-colors ${
                i === currentIndex ? "bg-[#5D625F]" : "bg-[#DDDDDD]"
              }`}
            />
          ))}
        </div>

        {/* Swtich */}
        <button
          onClick={handleNext}
          className="absolute bottom-6 right-6 flex md:hidden w-[35px] h-[35px] z-20 cursor-pointer shrink-0 bg-[#EFEFF1] rounded-full items-center justify-center border border-[#DEDEDE]"
        >
          <img src="/angleRight.svg" alt="arrow" className="w-[8px] h-[14px]" />
        </button>

        {hasImage && hasImagePosition === "top" && (
          <img
            src="/variantTop.svg"
            alt="variant"
            className="absolute top-0 right-0"
          />
        )}

        {hasImage && hasImagePosition === "bottom" && (
          <img
            src="/variantBottom.svg"
            alt="variant"
            className="absolute bottom-0 right-0"
          />
        )}

        {hasImage && hasImagePosition === "right" && (
          <img
            src="/variantLeft.svg"
            alt="variant"
            className="absolute top-1/2 -translate-y-1/2 right-3"
          />
        )}
      </div>

      {/* Connectors OUTSIDE the overflow-hidden card */}
      {isFirstOrSecond && (
        <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 -right-6 w-6 border-t-2 border-dotted border-[#B0B0B0]" />
      )}

      {isLast && (
        <>
          {/* Horizontal part */}
          <div className="hidden md:flex absolute bottom-0 right-[57%] w-[230%] border-t-2 border-dotted border-[#B0B0B0]">
            <svg
              className="absolute -top-[1.5px] -left-[2%]"
              width="60"
              height="20"
              fill="none"
              stroke="#B0B0B0"
              strokeWidth="2"
              strokeDasharray="2 2"
            >
              {/* Start right → go left → curve downward */}
              <path d="M 60 0 L 20 0 Q 0 0 0 27" />
            </svg>
          </div>

          <svg
            className="hidden md:flex absolute -bottom-[7px] left-1/2 -translate-x-1/2"
            width="60"
            height="30"
            fill="none"
            stroke="#B0B0B0"
            strokeWidth="2"
            strokeDasharray="2 2"
          >
            <path d="M 38 0 L 36 7 Q 31 25 7 21" />
          </svg>
        </>
      )}
    </div>
  );
};

export default HowYardDrives;
