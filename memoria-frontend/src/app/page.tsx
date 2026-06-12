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
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 200, damping: 20 },
    },
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col overflow-hidden relative">
      {/* Decorative clean background shapes */}
      <div className="absolute top-0 right-0 w-full h-[80vh] bg-gradient-to-bl from-blue-50 via-zinc-50 to-white -z-10 pointer-events-none" />
      <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -z-10 pointer-events-none" />

      {/* Navbar */}
      <nav className="glass-nav py-5 px-6 sm:px-12 flex justify-between items-center fixed w-full top-0">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-3"
        >
          <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Camera className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-zinc-900">Memoria</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-8"
        >
          <Link href="/explore" className="text-sm font-semibold text-zinc-500 hover:text-blue-600 transition-colors">
            Galleries
          </Link>
          <Link href="/login" className="text-sm font-semibold text-zinc-500 hover:text-blue-600 transition-colors">
            Sign In
          </Link>
          <Link href="/register" className="primary-btn">
            Create Account
          </Link>
        </motion.div>
      </nav>

      {/* Hero Section - Split Layout */}
      <main className="flex-grow flex flex-col lg:flex-row items-center justify-between px-6 lg:px-24 pt-40 pb-24 z-10 max-w-screen-2xl mx-auto w-full gap-16">
        
        {/* Left Typography */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start w-full lg:w-1/2 text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 rounded-full px-5 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-blue-700">Elevating Campus Photography</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-6xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight text-zinc-900 mb-8 leading-[1.05]">
            Curate your <br/>
            <span className="text-blue-600">best moments.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-xl text-zinc-500 max-w-lg mb-12 leading-relaxed font-light">
            Memoria is a minimalist, highly curated platform for universities. Relive your events through beautifully structured, AI-organized galleries.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/register" className="primary-btn text-lg px-8 py-4 flex items-center justify-center group">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/explore" className="secondary-btn bg-white border-zinc-200 text-lg px-8 py-4 flex items-center justify-center hover:bg-zinc-50 border">
              Browse Collections
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Images (Visual Composition) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full lg:w-1/2 relative h-[600px] hidden lg:block"
        >
          {/* Main big card */}
          <div className="absolute right-0 top-0 w-3/4 h-[500px] bg-zinc-100 rounded-[2.5rem] shadow-2xl overflow-hidden border border-zinc-200/60 z-10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
             <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-50" />
          </div>
          {/* Secondary overlapping card */}
          <div className="absolute left-0 bottom-0 w-2/3 h-[400px] bg-zinc-50 rounded-[2.5rem] shadow-xl overflow-hidden border border-zinc-200/60 z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500 backdrop-blur-xl">
             <div className="w-full h-full bg-gradient-to-tr from-rose-50 to-orange-50" />
          </div>
        </motion.div>
      </main>

      {/* Features - Clean Grid */}
      <section className="bg-zinc-50 border-t border-zinc-100 py-32">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto w-full px-6 lg:px-12 text-left"
        >
          {[
            {
              icon: <ImageIcon className="w-6 h-6 text-blue-600" />,
              title: "Aesthetic Galleries",
              desc: "Your photos deserve a beautiful canvas. Experience distraction-free, masonry viewing.",
              bg: "bg-blue-100",
            },
            {
              icon: <Users className="w-6 h-6 text-zinc-900" />,
              title: "Facial Recognition",
              desc: "Never lose a memory. Our AWS AI engine instantly finds you in the crowd.",
              bg: "bg-zinc-200",
            },
            {
              icon: <Sparkles className="w-6 h-6 text-rose-500" />,
              title: "Smart Curation",
              desc: "Automatic tagging organizes events into flawless, searchable collections.",
              bg: "bg-rose-100",
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white border border-zinc-100 rounded-3xl p-10 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-8 transition-transform group-hover:scale-110 duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-4">{feature.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <footer className="border-t border-zinc-200 py-12 text-center text-zinc-400 text-sm bg-white">
        <p className="font-medium tracking-wide">© {new Date().getFullYear()} MEMORIA PLATFORM. ENGINEERED FOR BEAUTY.</p>
      </footer>
    </div>
  );
}
