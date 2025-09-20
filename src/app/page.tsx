 "use client";
import { useState } from "react";

export default function HomePage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  return (
    <div
      className={`min-h-screen ${
        theme === "light" ? "bg-gray-100 text-black" : "bg-gray-900 text-white"
      } transition-all duration-500`}
    >
      {/* Navbar */}
      <header
        className={`w-full shadow-md ${
          theme === "light" ? "bg-white" : "bg-gray-800"
        }`}
      >
        <nav className="flex justify-between items-center max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold tracking-wide">
            Shoaib Hassan – AI Specialist
          </h1>
          <div className="flex gap-4">
            <button
              onClick={() => setTheme("light")}
              className={`px-4 py-2 rounded ${
                theme === "light"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 text-gray-300"
              }`}
            >
              Light Theme
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`px-4 py-2 rounded ${
                theme === "dark"
                  ? "bg-yellow-500 text-black"
                  : "bg-gray-300 text-black"
              }`}
            >
              Dark Theme
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto text-center py-16 px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Welcome to the World of AI
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto">
          Explore the future of Artificial Intelligence with cutting-edge
          research, smart applications, and real-world innovations. Learn, grow,
          and adapt with the technology of tomorrow.
        </p>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "Chatbots",
            desc: "Intelligent conversational agents built for businesses and users.",
          },
          {
            title: "Machine Learning",
            desc: "Data-driven models that learn and improve automatically.",
          },
          {
            title: "Computer Vision",
            desc: "AI systems that understand and process visual information.",
          },
          {
            title: "Natural Language",
            desc: "Smart text and speech recognition for real interactions.",
          },
          {
            title: "Robotics",
            desc: "Future-ready AI-powered automation and robotics.",
          },
          {
            title: "AI Ethics",
            desc: "Responsible, fair, and transparent artificial intelligence.",
          },
        ].map((card, i) => (
          <div
            key={i}
            className={`p-6 rounded-2xl shadow-md transition-all duration-300 ${
              theme === "light"
                ? "bg-white hover:bg-blue-50"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
            <p className="text-sm opacity-80">{card.desc}</p>
          </div>
        ))}
      </section>

      {/* About Section */}
      <section
        className={`py-16 px-6 ${
          theme === "light" ? "bg-gray-50" : "bg-gray-800"
        }`}
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="max-w-3xl mx-auto text-lg leading-relaxed">
            I am Shoaib Hassan, a specialist in Artificial Intelligence and
            Frontend Development. My mission is to merge human creativity with
            machine intelligence, creating applications that solve real-world
            problems while pushing the boundaries of what technology can achieve.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`mt-12 py-6 text-center ${
          theme === "light" ? "bg-white" : "bg-gray-900"
        }`}
      >
        <p className="opacity-70">
          © {new Date().getFullYear()} Shoaib Hassan | All Rights Reserved
        </p>
      </footer>
    </div>
  );
}
