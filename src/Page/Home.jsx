import React from "react";
import MyPicture from "../assets/My Picture.png";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import AboutMe from "./AboutMe";
import Skill from "./Skill";
import Contact from "./Contact";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="w-full min-h-screen bg-gradient-to-r from-blue-500 to-purple-500"
        id="home"
      >
        <div className="flex flex-col-reverse  md:flex-row justify-evenly items-center min-h-screen w-full px-6 py-24 gap-10">
          
          {/* Text Content */} 
          <div className="flex flex-col items-center md:items-start justify-center gap-4 max-w-xl text-center md:text-left">
            <p className="text-lg md:text-xl font-bold text-blue-200 tracking-widest uppercase">
              Welcome to my portfolio!
            </p>

            <TypeAnimation
              sequence={[
                "Bean Langeng", 3000,
                "A Web Developer", 2000,
                "A Fast Learner", 2000,
              ]}
              wrapper="h1"
              speed={50}
              repeat={Infinity}
              className="text-3xl md:text-5xl font-bold text-white"
            />

            <p className="text-sm md:text-lg text-gray-200 leading-relaxed">
              I'm a passionate web developer. I just started learning web
              development, but I'm eager to learn and grow in this field. I have
              a strong interest in creating beautiful and functional websites,
              and I'm excited to see where this journey takes me.
            </p>

            <button
              onClick={() => document.getElementById("skill")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-blue-800 hover:bg-blue-300 text-white font-bold py-3 px-6 rounded-3xl uppercase transition-all duration-300 hover:scale-105"
            >
              Explore My Skills
            </button>
          </div>

          {/* Image */}
          <motion.img
            src={MyPicture}
            alt="My Picture"
            className="w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full object-cover border-4 border-white drop-shadow-lg"
            initial={{ opacity: 0, x: 100 }}
            animate={{
              opacity: 1,
              x: 0,
              y: [0, -10, 0],
            }}
            transition={{
              opacity: { duration: 0.8 },
              x: { duration: 0.8 },
              y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{ scale: 1.1 }}
          />

        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="min-h-screen w-full">
        <AboutMe />
      </section>

      <section id="skill" className="min-h-screen w-full">
        <Skill />
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen w-full">
        <Contact />
      </section>
    </div>
  );
}