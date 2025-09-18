import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
const Header = () => {
  return (
    // Navigation
    <header className="flex items-center min-h-[80px] sm:min-h-[112px] w-full py-4 z-50">
      <div className="flex justify-between items-center w-full">
        {/* Logo */}
        <div className="flex items-center gap-2 z-20">
          <div className="flex items-center justify-center">
            <img
              src="/backyardLogo.svg"
              alt="Backyard Logo"
              className="w-[25.93px] h-[26.13px]"
            />
          </div>
          <span className="font-gilroy font-normal text-md text-[#333333F2]">
            Backyard
          </span>
        </div>

        {/* Navigations */}
        <Navigations />

        {/* button */}
        <button className="hidden md:block bg-[#303030] text-[#FBFBFC] text-[13px] font-gilroy px-6 py-3 cursor-pointer rounded-full text-center font-medium transition z-20">
          Connect
        </button>
        {/* <button className="md:hidden flex items-center justify-center bg-[#F6F7F8]  h-10 w-10 cursor-pointer rounded-lg border-1 border-[#DEDEE373] transition z-20">
          <img src="/hamburger.svg" alt="menu" className="w-[12px] h-[12px]" />
          <img src="/xButton.svg" alt="menu" className="w-[12px] h-[12px]" />
        </button> */}

        {/* Mobile menu */}
        <MobileMenu />
      </div>
    </header>
  );
};

const Navigations = () => {
  const [activeItem, setActiveItem] = useState("Home");

  const menuItems = [
    "Home",
    "About",
    "How it works",
    "Token Design",
    "YARD flywheel",
  ];

  return (
    <nav className="hidden md:flex gap-1 bg-[#E6E9EC52] py-1 px-1 rounded-full border-solid border-[1px] border-[#E1E1E275] z-20">
      {menuItems.map((item) => (
        <a
          key={item}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setActiveItem(item);
          }}
          className={`px-3 py-2 rounded-full font-gilroy text-[13px] font-medium transition-all duration-200 tracking-wide ${
            activeItem === item
              ? "bg-[#303030] text-[#FBFBFC] shadow-sm"
              : "text-[#AEB0B1] hover:text-gray-500 hover:bg-[#E6E8EC]"
          }`}
        >
          {item}
        </a>
      ))}
    </nav>
  );
};

// const MobileMenu = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeItem, setActiveItem] = useState("Home");

//   const menuItems = [
//     "Home",
//     "About",
//     "How it works",
//     "Token Design",
//     "YARD flywheel",
//   ];

//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   return (
//     <>
//       {/* Hamburger/Close button */}
//       <button
//         className="md:hidden flex items-center justify-center bg-[#F6F7F8] h-10 w-10 cursor-pointer rounded-lg border-1 border-[#DEDEE373] transition z-30 relative"
//         onClick={toggleMenu}
//         aria-label="Toggle menu"
//       >
//         <motion.img
//           src="/hamburger.svg"
//           alt="menu"
//           className="w-[12px] h-[12px] absolute"
//           initial={false}
//           animate={{
//             opacity: isOpen ? 0 : 1,
//             rotate: isOpen ? 90 : 0,
//           }}
//           transition={{ duration: 0.2 }}
//         />
//         <motion.img
//           src="/xButton.svg"
//           alt="close menu"
//           className="w-[12px] h-[12px] absolute"
//           initial={false}
//           animate={{
//             opacity: isOpen ? 1 : 0,
//             rotate: isOpen ? 0 : -90,
//           }}
//           transition={{ duration: 0.2 }}
//         />
//       </button>

//       {/* Mobile menu overlay and content */}
//       <AnimatePresence>
//         {isOpen && (
//           <>
//             {/* Background overlay */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.3 }}
//               className="fixed inset-0 bg-black/30 z-20 md:hidden"
//               onClick={toggleMenu}
//             />

//             {/* Menu content */}
//             <motion.div
//               initial={{ x: "100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "100%" }}
//               transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
//               className="fixed top-0 right-6 h-auto w-[200px] rounded-[20px] bg-[#292829] z-30 p-4 mt-18"
//             >
//               <nav className="h-auto flex flex-col gap-1.5">
//                 {menuItems.map((item) => (
//                   <motion.a
//                     key={item}
//                     href="#"
//                     onClick={(e) => {
//                       e.preventDefault();
//                       setActiveItem(item);
//                       // Close menu after selection if desired
//                       setIsOpen(false);
//                     }}
//                     className={`font-gilroy w-fit text-[14px] font-medium transition-all duration-200 tracking-wider rounded-lg  ${
//                       activeItem === item
//                         ? "text-white "
//                         : "text-[#7A7A7A] hover:text-white hover:bg-white/10"
//                     }`}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     {item}
//                   </motion.a>
//                 ))}
//                 <motion.button
//                   className="w-full text-[#303030] bg-[#FBFBFC] text-[14px] font-gilroy px-6 py-3 cursor-pointer rounded-full text-center font-medium transition z-20 mt-4"
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   Connect
//                 </motion.button>
//               </nav>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");
  const menuRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    "Home",
    "About",
    "How it works",
    "Token Design",
    "YARD flywheel",
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        // Check if the click is not on the hamburger button
        const hamburgerButton = document.querySelector(
          'button[aria-label="Toggle menu"]'
        );
        if (
          hamburgerButton &&
          !hamburgerButton.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Disable scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function to re-enable scrolling when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* Hamburger/Close button */}
      <button
        className="md:hidden flex items-center justify-center bg-[#F6F7F8] h-10 w-10 cursor-pointer rounded-lg border-1 border-[#DEDEE373] transition z-30 relative"
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <motion.img
          src="/hamburger.svg"
          alt="menu"
          className="w-[12px] h-[12px] absolute"
          initial={false}
          animate={{
            opacity: isOpen ? 0 : 1,
            rotate: isOpen ? 90 : 0,
          }}
          transition={{ duration: 0.2 }}
        />
        <motion.img
          src="/xButton.svg"
          alt="close menu"
          className="w-[12px] h-[12px] absolute"
          initial={false}
          animate={{
            opacity: isOpen ? 1 : 0,
            rotate: isOpen ? 0 : -90,
          }}
          transition={{ duration: 0.2 }}
        />
      </button>

      {/* Mobile menu overlay and content */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/30 z-20 md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu content */}
            <motion.div
              ref={menuRef}
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 right-6 h-auto w-[200px] rounded-[20px] bg-[#292829] z-30 p-4 mt-18"
            >
              <nav className="h-auto flex flex-col gap-1.5">
                {menuItems.map((item) => (
                  <motion.a
                    key={item}
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveItem(item);
                      setIsOpen(false);
                    }}
                    className={`font-gilroy w-fit text-[14px] font-medium transition-all duration-200 tracking-wider rounded-lg  ${
                      activeItem === item
                        ? "text-white "
                        : "text-[#7A7A7A] hover:text-white hover:bg-white/10"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item}
                  </motion.a>
                ))}
                <motion.button
                  className="w-full text-[#303030] bg-[#FBFBFC] text-[13px] font-gilroy px-6 py-3 cursor-pointer rounded-full text-center font-medium transition z-20 mt-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                >
                  Connect
                </motion.button>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
