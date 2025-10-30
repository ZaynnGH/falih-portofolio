"use client";
import Image from "next/image";

export default function Certificates() {
  const certificates = [
    { src: "/certs/cert1.jpg", title: "Sertifikat Ethical Hacking BY IBM" },
    { src: "/certs/cert2.jpg", title: "Sertifikat CyberSecurity BY GOOGLE" },
    { src: "/certs/cert3.jpg", title: "Sertifikat Networking Fundamentals" },
    { src: "/certs/cert4.jpg", title: "Sertifikat Tools Of Trade BY GOOGLE" },
  ];

  return (
    <section id="certificates" className="w-full max-w-3xl my-12 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6">📜 Sertifikat</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {certificates.map((cert, i) => (
          <a
            key={i}
            href={cert.src}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 p-4 rounded-xl hover:scale-105 transition-all duration-500 hover:shadow-purple-500/30"
          >
            <Image
              src={cert.src}
              alt={cert.title}
              width={240}
              height={160}
              className="rounded-lg object-cover mb-3"
            />
            <p className="text-gray-300">{cert.title}</p>
          </a>
        ))}
      </div>
    </section>
  );
}