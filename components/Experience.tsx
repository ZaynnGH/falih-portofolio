"use client";

export default function Experience() {
  const experiences = [
    { title: "Web Developer Intern", company: "TechnoLab ID", year: "2022", desc: "Membangun landing page responsif dengan React dan Tailwind." },
    { title: "Cybersecurity Researcher", company: "Carsthetic Media", year: "2022-2023", desc: "Menganalisis potensi celah keamanan dan membuat laporan mitigasi." },
    { title: "UI/UX Designer", company: "Freelance", year: "2023", desc: "Merancang antarmuka modern untuk aplikasi mobile dan website." },
    { title: "Photographer & Editor", company: "Carsthetic Media", year: "2023", desc: "Mengambil serta mengedit foto otomotif bergaya sinematik." },
    { title: "Frontend Engineer", company: "Freelance Project", year: "2024", desc: "Membangun website portofolio klien menggunakan Next.js dan API." },
    { title: "Network Tester", company: "Lab Cyber Universitas", year: "2024", desc: "Mengkonfigurasi server, firewall, dan melakukan penetrasi uji sistem lokal." },
    { title: "AI Integration Developer", company: "Independent", year: "2025", desc: "Menghubungkan sistem chatbot AI ke platform edukasi." },
    { title: "Fullstack Developer", company: "Freelance", year: "2025", desc: "Mengembangkan sistem top-up game berbasis QRIS dengan keamanan tinggi." },
  ];

  return (
    <section id="experience" className="w-full max-w-3xl my-10">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">💼 Pengalaman Kerja</h2>
      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <div key={i} className="bg-gray-800 p-5 rounded-xl hover:bg-gray-700 transition-all duration-300 shadow-md">
            <h3 className="text-xl font-semibold">{exp.title}</h3>
            <p className="text-purple-400 text-sm">{exp.company} • {exp.year}</p>
            <p className="text-gray-300 mt-2">{exp.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}