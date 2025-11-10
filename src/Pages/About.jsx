import React, { useEffect, memo, useMemo } from "react";
import {
  FileText,
  Code,
  Award,
  Globe,
  ArrowUpRight,
  Sparkles,
  UserCheck,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

// Memoized Components
const Header = memo(() => (
  <div className="text-center lg:mb-8 mb-2 px-[5%]">
    <div className="inline-block relative group">
      <h2
        className="text-4xl md:text-5xl font-black text-white"
        data-aos="zoom-in-up"
        data-aos-duration="600"
      >
        <span className="animate-gold-text-shine">About Me</span>
      </h2>
    </div>
    <p
      className="mt-2 text-gray-300 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2 font-bold"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-white" />
      Transforming ideas into digital experiences
      <Sparkles className="w-5 h-5 text-white" />
    </p>
  </div>
));

const ProfileImage = memo(() => (
  <div className="flex justify-end items-center sm:p-12 sm:py-0 sm:pb-0 p-0 py-2 pb-2">
    <div className="relative group" data-aos="fade-up" data-aos-duration="1000">
      {/* Golden gradient backgrounds with reduced complexity for mobile */}
      <div className="absolute -inset-6 opacity-[30%] z-0 hidden sm:block">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-500 rounded-full blur-2xl animate-spin-slower animate-gold-glow" />
        <div className="absolute inset-0 bg-gradient-to-l from-yellow-600 via-amber-600 to-yellow-600 rounded-full blur-2xl animate-pulse-slow opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-yellow-400 via-amber-400 to-yellow-400 rounded-full blur-2xl animate-float opacity-40" />
      </div>
      {/* Golden shading behind image */}
      <div className="absolute -inset-12 opacity-20 z-[-1] hidden sm:block">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/30 via-amber-500/20 to-yellow-500/30 rounded-full blur-3xl animate-gold-glow" />
      </div>
      <div className="relative">
        <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-[0_0_40px_rgba(255,215,0,0.4)] transform transition-all duration-700 group-hover:scale-105">
          <div className="absolute inset-0 border-4 border-yellow-500/40 rounded-full z-20 transition-all duration-700 group-hover:border-yellow-500/70 group-hover:scale-105 animate-gold-border-pulse" />

          {/* Optimized overlay effects - disabled on mobile */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 z-10 transition-opacity duration-700 group-hover:opacity-0 hidden sm:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/20 via-transparent to-amber-500/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 hidden sm:block" />

          <img
            src="/nikhil.jpg"
            alt="Profile"
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
            loading="lazy"
          />

          {/* Advanced hover effects - desktop only with gold */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 z-20 hidden sm:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-yellow-400/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-amber-400/10 to-transparent transform translate-y-full group-hover:-translate-y-full transition-transform duration-1000 delay-100" />
            <div className="absolute inset-0 rounded-full border-8 border-yellow-500/20 scale-0 group-hover:scale-100 transition-transform duration-700 animate-pulse-slow" />
          </div>
        </div>
      </div>
    </div>
  </div>
));

const StatCard = memo(
  ({ icon: Icon, color, value, label, description, animation }) => (
    <div
      data-aos={animation}
      data-aos-duration={1300}
      className="relative group"
    >
      <div className="relative z-10 bg-black/80 backdrop-blur-lg rounded-2xl p-6 border border-white/20 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-white/40 h-full flex flex-col justify-between animate-border-glow">
        <div className="absolute -z-10 inset-0 bg-white/5 opacity-10 group-hover:opacity-20 transition-opacity duration-300 animate-pulse-glow"></div>

        <div className="flex items-center justify-between mb-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white/10 border border-white/20 transition-transform group-hover:rotate-6 group-hover:scale-110">
            <Icon className="w-8 h-8 text-white" />
          </div>
          <span
            className="text-4xl font-black text-white"
            data-aos="fade-up-left"
            data-aos-duration="1500"
            data-aos-anchor-placement="top-bottom"
          >
            {value}
          </span>
        </div>

        <div>
          <p
            className="text-sm uppercase tracking-wider text-white mb-2 font-bold"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-anchor-placement="top-bottom"
          >
            {label}
          </p>
          <div className="flex items-center justify-between">
            <p
              className="text-xs text-gray-300 font-bold"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-anchor-placement="top-bottom"
            >
              {description}
            </p>
            <ArrowUpRight className="w-4 h-4 text-white group-hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </div>
  )
);

const AboutPage = () => {
  // Memoized calculations
  const { totalProjects, totalCertificates, YearExperience } = useMemo(() => {
    const storedProjects = JSON.parse(localStorage.getItem("projects") || "[]");
    const storedCertificates = JSON.parse(
      localStorage.getItem("certificates") || "[]"
    );

    const startDate = new Date("2021-11-06");
    const today = new Date();
    const experience =
      today.getFullYear() -
      startDate.getFullYear() -
      (today <
      new Date(today.getFullYear(), startDate.getMonth(), startDate.getDate())
        ? 1
        : 0);

    return {
      totalProjects: storedProjects.length,
      totalCertificates: storedCertificates.length,
      YearExperience: experience,
    };
  }, []);

  // Optimized AOS initialization
  useEffect(() => {
    const initAOS = () => {
      AOS.init({
        once: false,
      });
    };

    initAOS();

    // Debounced resize handler
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initAOS, 250);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  // Memoized stats data
  const statsData = useMemo(
    () => [
      {
        icon: Code,
        color: "from-white to-white",
        value: totalProjects,
        label: "Total Projects",
        description: "Innovative web solutions crafted",
        animation: "fade-right",
      },
      {
        icon: Award,
        color: "from-white to-white",
        value: totalCertificates,
        label: "Certificates",
        description: "Professional skills validated",
        animation: "fade-up",
      },
      {
        icon: Globe,
        color: "from-white to-white",
        value: YearExperience,
        label: "Years of Experience",
        description: "Continuous learning journey",
        animation: "fade-left",
      },
    ],
    [totalProjects, totalCertificates, YearExperience]
  );

  return (
    <div
      className="h-auto pb-[10%] text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] mt-10 sm-mt-0 bg-black"
      id="About"
    >
      <Header />

      <div className="w-full mx-auto pt-8 sm:pt-12 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              <span className="text-white">
                Hello, I'm
              </span>
                <span
                className="block mt-2 text-white"
                data-aos="fade-right"
                data-aos-duration="1300"
              >
                Nikhil Palyal
              </span>
            </h2>

            <p
              className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed text-justify pb-4 sm:pb-0 font-bold"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              A Full-Stack Developer and AI enthusiast currently pursuing Computer Science and Engineering (AI). I focus on building products that combine clean design, efficient code, and meaningful user experience. I love solving real problems through technology — whether it's developing web applications, experimenting with AI, or exploring cloud systems.
            </p>
            <p
              className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed text-justify pb-4 sm:pb-0 font-bold mt-4"
              data-aos="fade-right"
              data-aos-duration="1600"
            >
              Every project I build is a step toward mastering the art of creating digital experiences that make an impact.
            </p>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-4 lg:px-0 w-full">
              <a
                href=""
                className="w-full lg:w-auto"
              >
                <button
                  data-aos="fade-up"
                  data-aos-duration="800"
                  className="w-full lg:w-auto sm:px-6 py-2 sm:py-3 rounded-lg bg-black border-2 border-yellow-500/50 text-yellow-400 font-black transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-yellow-500 hover:to-amber-500 hover:text-black flex items-center justify-center lg:justify-start gap-2 shadow-lg hover:shadow-xl"
                >
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" /> Download CV
                </button>
              </a>
              <a href="#Portofolio" className="w-full lg:w-auto">
                <button
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  className="w-full lg:w-auto sm:px-6 py-2 sm:py-3 rounded-lg border-2 border-yellow-500/50 text-yellow-400 font-black transition-all duration-300 hover:scale-105 flex items-center justify-center lg:justify-start gap-2 hover:bg-yellow-500/10 hover:border-yellow-500/80"
                >
                  <Code className="w-4 h-4 sm:w-5 sm:h-5" /> View Projects
                </button>
              </a>
            </div>
          </div>

          <ProfileImage />
        </div>

        <a href="#Portofolio">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 cursor-pointer">
            {statsData.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </a>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes spin-slower {
          to {
            transform: rotate(360deg);
          }
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
        .animate-pulse-slow {
          animation: pulse 3s infinite;
        }
        .animate-spin-slower {
          animation: spin-slower 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default memo(AboutPage);
