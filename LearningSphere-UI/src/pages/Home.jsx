import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <h1 className="text-4xl font-bold text-blue-400">Hello Tailwind!</h1>

    </>
  );
}
