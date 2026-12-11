import Hero from "../sections/Hero.jsx";
import Whatwedo from "../sections/Whatwedo.jsx";

import FAQ from "../components/FAQ.jsx";
import Experiences from "../sections/Experience.jsx";
import ProcessSection from "../sections/ProcessSection.jsx";
import Contact from "../sections/Contact.jsx";
import TrustedBy from "../components/TrustedBy.jsx";
import Testimonials from "../components/Testimonials.jsx";

export default function HomeLayout() {
  return (
    <>
      <Hero />
      <Whatwedo />
      <TrustedBy />
      <Testimonials/>
      <FAQ />
      <Experiences />
      <ProcessSection />
      <Contact />
    </>
  );
}