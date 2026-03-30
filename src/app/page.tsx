import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Downloads from "@/components/Downloads";
import Support from "@/components/Support";
import News from "@/components/News";
import Company from "@/components/Company";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <Downloads />
        <Support />
        <News />
        <Company />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
