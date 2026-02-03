import Image from "next/image";
import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Hero Section with Floating Animation */}
      <section className="w-full max-w-4xl text-center animate-fadeIn animate-float">
        <h1 className="text-5xl font-bold text-primary mb-4">
          PAIB Bhawana Portfolio
        </h1>
        <p className="text-2xl text-secondary mb-6">
          Head: Sir Muhammad Langrah
        </p>
        <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-accent animate-float">
          <Image
            src="/sir.jpeg"
            alt="My Picture"
            fill
            className="object-cover"
          />
        </div>
        <p className="text-lg mb-8">
          Welcome to the multifunctional portfolio showcasing our latest features
          with modern animations.
        </p>
      </section>

      {/* About Section */}
      <section className="w-full max-w-4xl my-12 animate-fadeIn">
        <h2 className="text-3xl font-semibold text-primary mb-4">About Us</h2>
        <p className="text-lg">
          PAIB Bhawana is led by Sir Muhammad Langrah. We focus on innovative
          projects with multicolored designs and multi-features.
        </p>
      </section>

      {/* Projects Section with Boxed Colored Buttons */}
      <section className="w-full max-w-4xl my-12 animate-fadeIn">
        <h2 className="text-3xl font-semibold text-primary mb-4">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="px-6 py-3 bg-secondary text-white font-bold rounded-lg border-2 border-secondary hover:bg-transparent hover:text-secondary transition duration-300">
            Project 1
          </button>
          <button className="px-6 py-3 bg-accent text-white font-bold rounded-lg border-2 border-accent hover:bg-transparent hover:text-accent transition duration-300">
            Project 2
          </button>
          <button className="px-6 py-3 bg-primary text-white font-bold rounded-lg border-2 border-primary hover:bg-transparent hover:text-primary transition duration-300">
            Project 3
          </button>
        </div>
      </section>

      {/* YouTube Video Section */}
      <section className="w-full max-w-4xl my-12 animate-fadeIn">
        <h2 className="text-3xl font-semibold text-primary mb-4">
          Featured Video
        </h2>
        <iframe
          className="w-full h-64 md:h-96"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with your actual YouTube video ID
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </section>

      {/* Social Media Links */}
      <section className="w-full max-w-4xl my-12 animate-fadeIn">
        <h2 className="text-3xl font-semibold text-primary mb-4">
          Connect With Us
        </h2>
        <div className="flex justify-center space-x-6">
          <a
            href="https://twitter.com/yourhandle"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-primary hover:text-secondary transition"
          >
            Twitter
          </a>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-primary hover:text-secondary transition"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-primary hover:text-secondary transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full max-w-4xl my-12 animate-fadeIn">
        <h2 className="text-3xl font-semibold text-primary mb-4">Contact</h2>
        <p className="text-lg">Email: contact@paibbhawana.com</p>
      </section>
    </main>
  );
}