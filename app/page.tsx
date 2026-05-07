import Navbar from "@/Components/Navbar";
import About from "@/Components/About";
import Hero from "@/Components/Hero";
import Features from "@/Components/Features";
import Story from "@/Components/Story";
import Contact from "@/Components/Contact";
import Footer from "@/Components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Story />
      <Contact />
      <Footer />
    </main>
  );
}
