"use client";

import Link from "next/link";
import { Camera, Users, Sparkles, ArrowRight, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 flex flex-col overflow-hidden relative">
      {/* Decorative ambient background */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-violet-600/15 rounded-full blur-[140px] -z-10 pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -z-10 pointer-events-none mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-500/5 rounded-full blur-[150px] -z-10 pointer-events-none mix-blend-screen" />

      {/* Navbar */}
      <nav className="glass-nav py-4 px-6 sm:px-12 flex justify-between items-center fixed w-full top-0">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center space-x-3"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Camera className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 to-zinc-400">Memoria</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center space-x-6"
        >
          <Link href="/explore" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-300">
            Explore
          </Link>
          <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-300">
            Sign In
          </Link>
          <Link href="/register" className="primary-btn px-5 py-2.5 text-sm font-semibold tracking-wide hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]">
            Get Started
          </Link>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 text-center z-10 pt-40 pb-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center max-w-5xl w-full"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-zinc-900/40 border border-white/5 rounded-full px-5 py-2 mb-10 backdrop-blur-xl shadow-2xl">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-zinc-300">Next-gen AI photo management for campuses</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-6xl sm:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-500 mb-8 max-w-4xl leading-[1.1]">
            Capture the moment. <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400">Share the memory.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-xl text-zinc-400 max-w-2xl mb-12 leading-relaxed font-light">
            Memoria is the dedicated platform for university clubs to organize, share, and manage event photos using AI. Relive the best moments of your college experience.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
            <Link href="/register" className="primary-btn text-lg px-10 py-4 flex items-center justify-center shadow-lg shadow-violet-500/25 group">
              Join the Platform
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/explore" className="secondary-btn bg-zinc-900/50 backdrop-blur-md border-white/10 text-lg px-10 py-4 flex items-center justify-center hover:bg-white/5">
              Explore Galleries
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full text-left"
        >
          {[
            {
              icon: <ImageIcon className="w-6 h-6 text-violet-400" />,
              title: "AI Smart Tagging",
              desc: "Powered by AWS. Upload photos and let the AI instantly analyze and tag semantic objects.",
              bg: "bg-violet-500/10",
              border: "group-hover:border-violet-500/30"
            },
            {
              icon: <Users className="w-6 h-6 text-cyan-400" />,
              title: "Facial Recognition",
              desc: "Register once. Our AI automatically scans and tags you in images you appear in.",
              bg: "bg-cyan-500/10",
              border: "group-hover:border-cyan-500/30"
            },
            {
              icon: <Sparkles className="w-6 h-6 text-rose-400" />,
              title: "Premium Galleries",
              desc: "Immersive masonry grids and dynamic watermarking for your club's best moments.",
              bg: "bg-rose-500/10",
              border: "group-hover:border-rose-500/30"
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`base-card p-8 group relative overflow-hidden backdrop-blur-sm bg-zinc-900/30 border-white/5 ${feature.border}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 border border-white/5`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-zinc-100 mb-3">{feature.title}</h3>
              <p className="text-base text-zinc-400 font-light leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </main>

      <footer className="border-t border-white/5 py-10 text-center text-zinc-600 text-sm backdrop-blur-md bg-black/20">
        <p>© {new Date().getFullYear()} Memoria Platform. Powered by Next.js & AWS.</p>
      </footer>
    </div>
  );
}
