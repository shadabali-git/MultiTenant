import Header from "./Header";
import Hero from "./Hero";
import Stats from "./Stats";
import About from "./About";
import Academics from "./Academics";
import Admissions from "./Admissions";
import SchoolLife from "./SchoolLife";
import Contact from "./Contact";
import Footer from "./Footer";

export default function Main() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Academics />
        <Admissions />
        <SchoolLife />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
