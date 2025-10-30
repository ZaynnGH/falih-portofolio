"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <main className={`min-h-screen flex flex-col items-center px-4 py-10 transition-all duration-700 ${
      darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
    }`}>
      
      {/* Tombol Dark Mode */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-6 right-6 text-2xl p-2 rounded-md hover:scale-110 transition-transform duration-300"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      {/* Foto Profil */}
      <div className="relative w-28 h-28 sm:w-36 sm:h-36 mb-6 rounded-full overflow-hidden ring-4 ring-purple-500/50 hover:scale-105 transition-transform duration-300 shadow-lg">
        <Image
          src="/images/falih.jpg"
          alt="Falih Husen"
          fill
          className="object-cover rounded-full"
          priority
        />
      </div>

      {/* Nama & Deskripsi */}
      <h1 className="text-3xl sm:text-5xl font-bold mb-2 text-center">Falih Husen</h1>
      <p className="text-sm sm:text-lg text-gray-400 mb-8 text-center max-w-xl">
        Fotografer otomotif dan pengembang web yang antusias dengan keamanan siber serta teknologi visual modern.
      </p>

      {/* Social Links */}
      <div className="flex gap-6 mb-10">
        <a href="https://www.linkedin.com/in/falih-husen-604748278?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" className="hover:text-purple-400 transition-colors">LinkedIn</a>
        <a href="https://github.com/ZaynnGH" target="_blank" className="hover:text-purple-400 transition-colors">GitHub</a>
        <a href="https://www.instagram.com/lexia_3er?igsh=MXNyNHBhdHpzcWJmOA%3D%3D&utm_source=qr" target="_blank" className="hover:text-purple-400 transition-colors">Instagram</a>
      </div>

      <Experience />
      <Certificates />

      <footer className="mt-14 text-gray-500 text-sm text-center">
        © 2025 Falih Husen — All Rights Reserved.
      </footer>
    </main>
  );
}