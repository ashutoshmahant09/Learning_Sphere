import React from "react";

export default function Hero() {
  return (
    <section className="flex flex-col items-center text-center py-24 px-6 bg-blue-50">
      <h2 className="text-4xl font-bold text-gray-800 max-w-3xl">
        Learn, Teach & Grow with Our Organization
      </h2>

      <p className="text-lg text-gray-600 max-w-2xl mt-4">
        A platform where students can learn, teachers can stream live lectures,
        and admins can manage everything efficiently.
      </p>

      <button className="mt-8 px-6 py-3 bg-blue-600 text-white text-lg rounded-lg shadow hover:bg-blue-700 transition">
        Get Started
      </button>
    </section>
  );
}
