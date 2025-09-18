import Footer from "./components/footer";
import Hero from "./components/hero";
import HowItWorks from "./components/howItWorks";
import HowYardDrives from "./components/howYardDrives";
import TokenDesign from "./components/tokenDesign";
import WhatIsBackyard from "./components/whatIsBackyard";

function App() {
  return (
    <>
      <main>
        <Hero />
        <WhatIsBackyard />
        <HowItWorks />
        <TokenDesign />
        <HowYardDrives />
        <Footer />
      </main>
    </>
  );
}

export default App;
