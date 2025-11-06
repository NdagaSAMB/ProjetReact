import React from "react";

const SkillineSection: React.FC = () => {
  return (
    <section className="py-12 px-4">
      {/* ===================== SECTION INTRO ===================== */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        {/* --- Titre principal --- */}
        <h2 className="text-3xl font-bold">
          What is <span className="text-yellow-500">Skilline?</span>
        </h2>

        {/* --- Paragraphe descriptif --- */}
        <p className="mt-4 text-gray-600">
          Skilline is a platform that allows educators to create online classes
          whereby they can store the course materials online; manage assignments,
          quizzes and exams; monitor due dates; grade results and provide students
          with feedback all in one place.
        </p>
      </div>

      {/* ===================== DEUX CARTES (INSTRUCTOR / STUDENT) ===================== */}
      <div className="flex flex-col md:flex-row justify-center gap-8 mb-16">
        
        {/* --- Carte 1 : FOR INSTRUCTORS --- */}
        <div
          className="relative w-full md:w-[450px] h-64 rounded-2xl overflow-hidden shadow-lg"
          style={{
            backgroundImage: "url('/images/instructor.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* --- Superposition sombre + contenu texte/bouton --- */}
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center">
            <h3 className="text-2xl font-semibold text-white mb-4">
              FOR INSTRUCTORS
            </h3>
            <button className="px-6 py-2 border-2 border-white text-white rounded-full hover:bg-blue-500 transition-all">
              Start a class today
            </button>
          </div>
        </div>

        {/* --- Carte 2 : FOR STUDENTS --- */}
        <div
          className="relative w-full md:w-[450px] h-64 rounded-2xl overflow-hidden shadow-lg"
          style={{
            backgroundImage: "url('/images/Students.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* --- Superposition sombre + contenu texte/bouton --- */}
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center">
            <h3 className="text-2xl font-semibold text-white mb-4">
              FOR STUDENTS
            </h3>
            <button className="px-6 py-2 border-2 border-white text-white rounded-full hover:bg-blue-500 transition-all">
              Enter access code
            </button>
          </div>
        </div>
      </div>

      {/* ===================== SECTION TEXTE + IMAGE ===================== */}
           <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 px-4 mb-24">
        
        {/* --- Bloc texte --- */}
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            <span className="text-orange-500">
              Everything you can do in a physical classroom,
            </span>{" "}
            <span className="text-orange-500">
              you can do with Skilline
            </span>
          </h2>

          <p className="text-gray-600 mb-4">
            Skilline's school management software helps traditional and online
            schools manage scheduling, attendance, payments and virtual classrooms
            all in one secure cloud-based system.
          </p>

          <a href="#" className="text-blue-700 font-medium">
            Learn More
          </a>
        </div>

        {/* --- Bloc image --- */}
        <div className="md:w-1/2 relative">
          {/* --- Image principale --- */}
          <img
            src="/images/classroom.png"
            alt="Classroom"
            className="rounded-xl shadow-lg w-full"
          />

          {/* --- Bouton lecture centré --- */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <button className="bg-white p-4 rounded-full shadow-lg">▶</button>
          </div>

          {/* --- Décoration : carré bleu --- */}
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-blue-400 rounded-lg"></div>

          {/* --- Décoration : carré orange --- */}
          <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-orange-500 rounded-lg"></div>
        </div>
      </div>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-[#252641] text-white py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">

          {/* --- Section Newsletter --- */}
          <div className="bg-[#2F327D] rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-medium mb-3">Subscribe Now</h3>
            <p className="text-sm mb-4">
              Subscribe to get information about our latest courses and updates.
            </p>

            {/* --- Champ email + bouton --- */}
            <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-1.5 text-sm rounded-full border border-gray-300 focus:outline-none text-gray-700"
              />
              <button className="bg-[#49BBBD] hover:bg-teal-500 text-white px-4 py-1.5 text-sm rounded-full font-medium">
                Subscribe Now
              </button>
            </div>
          </div>

          {/* --- Bas du footer : logo + liens sociaux + droits --- */}
          <div className="pt-4">
            <div className="flex flex-col items-center space-y-4">

              {/* --- Logo Skilline --- */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-[#252641] font-bold text-sm">S</span>
                </div>
                <span className="text-lg font-bold">Skilline</span>
              </div>

              {/* --- Texte d'accroche --- */}
              <p className="text-gray-300 text-sm max-w-md">
                Virtual Class for Zoom is now available in the Skilline.
              </p>

              {/* --- Icônes réseaux sociaux --- */}
              <div className="flex space-x-3 pt-2">
                {["facebook", "twitter", "instagram", "linkedin"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-7 h-7 rounded-full border border-gray-400 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <span className="sr-only">{social}</span>
                    <span className="text-xs">
                      {social === "facebook"
                        ? "f"
                        : social === "twitter"
                        ? "t"
                        : social === "instagram"
                        ? "i"
                        : "in"}
                    </span>
                  </a>
                ))}
              </div>

              {/* --- Copyright --- */}
              <p className="text-gray-400 text-xs pt-2">
                © 2023 Skilline. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default SkillineSection;
