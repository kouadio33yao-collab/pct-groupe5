"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Galerie from "@/components/Galerie";
import Team from "@/components/Team";
import Blog from "@/components/Blog";
import Resultats from "@/components/Resultats";
import Videos from "@/components/Videos";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Galerie />
      <Team />
      <Blog />
      <Resultats />
      <Videos />
      <Footer />
    </main>
  );
}
