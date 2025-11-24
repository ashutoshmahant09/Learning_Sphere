import React from "react";

export default function About() {
  return (
    <section className="py-20 px-10">
      <h2 className="text-3xl font-bold text-center mb-8">About Us</h2>

      <div className="max-w-4xl mx-auto text-center text-gray-700 text-lg leading-relaxed">
        <p>
          EduStream is an educational platform designed for modern learning.
          Students can attend live classes, teachers can stream lectures, and
          admins can manage content, users, and analytics.
        </p>

        <p className="mt-4">
          Our mission is to connect learners and educators through a
          user-friendly, high-quality digital experience.
        </p>
      </div>
    </section>
  );
}
