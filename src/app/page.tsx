import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Promotion from "@/components/Promotion";
import Articles from "@/components/Articles";
import Profile from "@/components/Profile";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Products />
      <Promotion />
      <Articles />
      <Profile />
      <Contact />
    </main>
  );
}
