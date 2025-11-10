import React from "react";
import { Linkedin, Github, Instagram, ExternalLink } from "lucide-react";

// Only include the three provided profiles and make them the site's primary external links.
const socialLinks = [
  {
    name: "LinkedIn",
    displayName: "LinkedIn",
    subText: "Nikhil Palyal",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/nikhil-palyal-7413a7328/",
    color: "#0A66C2",
    gradient: "from-[#0A66C2] to-[#0077B5]",
    isPrimary: true,
  },
  {
    name: "GitHub",
    displayName: "GitHub",
    subText: "NikhilPalyal",
    icon: Github,
    url: "https://github.com/Nikhilpalyal",
    color: "#ffffff",
    gradient: "from-[#333] to-[#24292e]",
  },
  {
    name: "Instagram",
    displayName: "Instagram",
    subText: "@nikhil_palyal_004",
    icon: Instagram,
    url: "https://www.instagram.com/nikhil_palyal_004/",
    color: "#E4405F",
    gradient: "from-[#833AB4] via-[#E4405F] to-[#FCAF45]",
  },
];

const SocialLinks = () => {
  const linkedIn = socialLinks.find((link) => link.isPrimary);
  const otherLinks = socialLinks.filter((link) => !link.isPrimary);

  return (
    <div className="w-full bg-black/80 border border-white/20 rounded-2xl p-6 py-8 backdrop-blur-xl animate-border-glow">
      <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
        <span className="inline-block w-8 h-1 bg-white rounded-full"></span>
        Connect With Me
      </h3>

      <div className="flex flex-col gap-4">
        {/* LinkedIn - Primary Row */}
        <a
  href={linkedIn.url}
  target="_blank"
  rel="noopener noreferrer"
  className="group relative flex items-center justify-between p-4 rounded-lg 
             bg-black/80 border border-white/20 overflow-hidden
             hover:border-white/40 transition-all duration-500 animate-border-glow"
>
  {/* Hover Gradient Background */}
  <div 
    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500
               bg-white animate-pulse-glow"
  />
  
  {/* Content Container */}
  <div className="relative flex items-center gap-4">
    {/* Icon Container */}
    <div className="relative flex items-center justify-center">
      <div 
        className="absolute inset-0 opacity-20 rounded-md transition-all duration-500
                   group-hover:scale-110 group-hover:opacity-30 bg-white"
      />
      <div className="relative p-2 rounded-md">
        <linkedIn.icon
          className="w-6 h-6 transition-all duration-500 group-hover:scale-105 text-white"
        />
      </div>
    </div>

    {/* Text Container */}
    <div className="flex flex-col">
      <span className="text-lg font-black pt-[0.2rem] text-white tracking-tight leading-none group-hover:text-white transition-colors duration-300">
        {linkedIn.displayName}
      </span>
      <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300 font-bold">
        {linkedIn.subText}
      </span>
    </div>
  </div>

  {/* External Link */}
  <ExternalLink 
    className="relative w-5 h-5 text-gray-400 group-hover:text-white
               opacity-0 group-hover:opacity-100 transition-all duration-300
               transform group-hover:translate-x-0 -translate-x-1"
  />

  {/* Shine Effect */}
  <div 
    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                  translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
  </div>
</a>


        {/* Grid for remaining links (GitHub, Instagram) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 p-4 rounded-xl 
                       bg-black/80 border border-white/20 overflow-hidden
                       hover:border-white/40 transition-all duration-500 animate-border-glow"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-white animate-pulse-glow"
              />

              <div className="relative flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20 rounded-lg transition-all duration-500 group-hover:scale-125 group-hover:opacity-30 bg-white"
                />
                <div className="relative p-2 rounded-lg">
                  <link.icon className="w-5 h-5 transition-all duration-500 group-hover:scale-110 text-white" />
                </div>
              </div>

              {/* Text Container */}
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-black text-white group-hover:text-white transition-colors duration-300">
                  {link.displayName}
                </span>
                <span className="text-xs text-gray-300 truncate group-hover:text-white transition-colors duration-300 font-bold">
                  {link.subText}
                </span>
              </div>

              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-white ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-2" />

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialLinks;