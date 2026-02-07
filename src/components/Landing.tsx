"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiMail, FiDownload, FiArrowRight } from "react-icons/fi";
import Adil from "../../public/adil.png";

export default function Landing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c5ae79]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#c5ae79]/3 rounded-full blur-3xl" />
      </div>

      <main className="relative container mx-auto px-4 md:px-8 lg:px-16 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full py-12">
          {/* Image Section */}
          <motion.div className="relative flex justify-center lg:justify-end" initial="hidden" animate="visible" variants={containerVariants}>
            <div className="absolute w-full h-full max-w-2xl bg-gradient-to-br from-[#c5ae79]/5 to-black/30 rounded-3xl rotate-3 blur-sm" />
            <div className="absolute w-full h-full max-w-2xl border border-[#c5ae79]/10 rounded-3xl rotate-6" />

            <motion.div
              className="relative z-10 w-full max-w-2xl"
              variants={itemVariants}
              animate={{ y: [0, -15, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
            >
              <div className="relative w-full aspect-square max-w-[500px] mx-auto rounded-2xl overflow-hidden border-2 border-[#c5ae79]/20 shadow-2xl shadow-[#c5ae79]/10">
                <Image alt="Abdul Rahman Adil" src={Adil} fill className="object-contain p-4" sizes="(max-width: 768px) 80vw, (max-width: 1024px) 40vw, 35vw" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#c5ae79]/3 to-transparent" />
                {["tl", "tr", "bl", "br"].map((pos) => (
                  <div key={pos} className={`absolute ${pos.includes('t') ? 'top-0' : 'bottom-0'} ${pos.includes('l') ? 'left-0' : 'right-0'} w-16 h-16 border-${pos.includes('t') ? 't' : 'b'}-2 border-${pos.includes('l') ? 'l' : 'r'}-2 border-[#c5ae79]/30 rounded-${pos}-2xl`} />
                ))}
              </div>

              <motion.div
                className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-[#c5ae79]/20 to-transparent rounded-2xl rotate-45"
                animate={{ y: [0, -20, 0], rotate: [45, 50, 45] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              />
              <motion.div
                className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-tr from-[#c5ae79]/15 to-transparent rounded-2xl -rotate-12"
                animate={{ y: [0, 20, 0], rotate: [-12, -5, -12] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              />
              <div className="absolute -inset-4 bg-gradient-to-r from-[#c5ae79]/5 to-transparent rounded-3xl blur-xl -z-10" />
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div className="relative z-10" initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div variants={itemVariants}>
              <h3 className="text-gray-400 font-light text-lg md:text-xl mb-4 tracking-wider">Hi, I&apos;m</h3>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-4 tracking-tight">
                <span className="bg-gradient-to-r from-[#c5ae79] to-[#e4d4a4] bg-clip-text text-transparent">Abdul Rahman</span>
                <br />
                <span className="text-white">Adil</span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="relative inline-block mb-8">
                <h2 className="text-xl md:text-2xl text-gray-300 font-medium tracking-wide">Frontend Developer</h2>
                <div className="absolute -bottom-2 left-0 w-full h-px bg-gradient-to-r from-[#c5ae79] to-transparent" />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10 max-w-2xl tracking-wide">
                Passionate Frontend Developer crafting modern, responsive web experiences with React, Next.js, and TypeScript. 
                Dedicated to creating elegant solutions that blend aesthetics with functionality. 
                Constantly evolving, always building—let&apos;s create something impactful together.
              </p>
            </motion.div>

            <motion.div className="flex flex-wrap gap-4" variants={itemVariants}>
              <button className="group relative px-8 py-4 bg-transparent border border-[#c5ae79] rounded-lg overflow-hidden transition-all duration-300 hover:border-[#d4c08e] hover:shadow-lg hover:shadow-[#c5ae79]/20">
                <div className="absolute inset-0 bg-gradient-to-r from-[#c5ae79] to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                <div className="flex items-center gap-3">
                  <FiMail className="text-[#c5ae79] text-lg" />
                  <span className="text-[#c5ae79] font-medium tracking-wide">Get in Touch</span>
                  <FiArrowRight className="text-[#c5ae79] text-lg transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </button>

              <button onClick={() => window.open("https://drive.google.com/file/d/1n6dlFeQgas3aoXf5mTsuk1pG7HPZaEr_/view?usp=drive_link")} className="group relative px-8 py-4 bg-gradient-to-r from-[#c5ae79]/10 to-[#c5ae79]/5 border border-[#c5ae79]/30 rounded-lg overflow-hidden transition-all duration-300 hover:from-[#c5ae79]/20 hover:to-[#c5ae79]/10 hover:border-[#c5ae79]/50 hover:shadow-lg hover:shadow-[#c5ae79]/10">
                <div className="flex items-center gap-3">
                  <FiDownload className="text-[#c5ae79] text-lg" />
                  <span className="text-[#c5ae79] font-medium tracking-wide">Download CV</span>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c5ae79] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            </motion.div>

            <motion.div className="mt-12 flex flex-wrap gap-3" variants={itemVariants}>
              {["React", "Next.js", "TypeScript", "Tailwind CSS"].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-black/50 border border-gray-800 rounded-full text-gray-400 text-sm tracking-wide backdrop-blur-sm hover:border-[#c5ae79]/30 hover:text-[#c5ae79]/80 transition-all duration-300">
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
          <div className="w-px h-16 bg-gradient-to-b from-[#c5ae79] to-transparent" />
        </motion.div>
      </main>
    </div>
  );
}