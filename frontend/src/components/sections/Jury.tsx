"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { User, Building2, Linkedin, GraduationCap } from "lucide-react";

// Card Component
const Card = ({ children, className = "" }) => (
  <div className={`bg-muted rounded-lg shadow-sm border ${className}`}>
    {children}
  </div>
);

// --- Data ---

const juryMembers = [
  { name: "Mr. Madhusudhan", role: "Senior Manager, Product Management, AI SoC", company: "Intel, Bangalore", linkedin: "https://www.linkedin.com/in/madhusudan-k/", image: "" },
  { name: "Dr. Srinivasan Aruchamy", role: "Principal Scientist", company: "CSIR-CMERI", linkedin: "https://www.linkedin.com/in/dr-srinivasan-aruchamy/", image: "" },
  { name: "Mr. Azad Sheriff", role: "Director / Software Architect", company: "Octa, Bangalore", image: "" },
  { name: "Dr. C. S. Saravana Kumar", role: "Senior Software Architect", company: "Bosch Global Software Technologies", linkedin: "https://www.linkedin.com/in/dr-saravana-kumar-c-s/", image: "" },
  { name: "Ms. Usha Rengaraju", role: "Kaggle Grandmaster, Head of Research", company: "Exa Protocol", linkedin: "https://www.linkedin.com/in/usha-rengaraju/", image: "" },
];

const facultyCoordinators = [
  { name: "Dr. V Senthil Kumaran", role: "Faculty Advisor - Coding Club", company: "Department of AMCS", linkedin: "https://www.linkedin.com/in/vskpsgtech/", image: "" },
  { name: "Dr. Gopika Rani N", role: "Assistant Professor (Sl. Gr.)", company: "Department of CSE", image: "" },
];

const leadCoordinators = [
  { name: "Harini P", company: "CSE" },
  { name: "Muralitharan", company: "BME" },
  { name: "Irudaya Paulin", company: "Production" },
  { name: "Abilash", company: "AI ML" },
  { name: "Sai Kabilan", company: "ECE" },
  { name: "Swetha", company: "ICE" },
  { name: "Yashini", company: "FT" },
];

const associateCoordinators = [
  { name: "Anish", company: "Mech" },
  { name: "Nithiish S D", company: "AMCS" },
  { name: "Praveen R P", company: "CSE" },
];

// --- Member Card Component ---

const MemberCard = ({ member, index, isStudent = false }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.05 }}
  >
    <Card className="p-5 h-full hover:shadow-md transition-all duration-300 border-gray-200 ">
      <div className="flex items-center gap-4">
        <div className="relative flex-shrink-0">
          {/* Photo Section - Bigger for Jury/Faculty Members */}
          <div className={`rounded-full flex items-center justify-center overflow-hidden ${
            isStudent 
              ? 'w-12 h-12 bg-purple-100' 
              : 'w-20 h-20 bg-blue-50 border-2 border-blue-200'
          }`}>
            {member.image ? (
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-full object-cover"
              />
            ) : (
              isStudent ? (
                <GraduationCap className="w-6 h-6 text-gray-600" />
              ) : (
                <User className="w-8 h-8 text-blue-600" />
              )
            )}
          </div>
          
          {/* LinkedIn Badge - Only for non-students with LinkedIn */}
          {!isStudent && member.linkedin && (
            <a 
              href={member.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="absolute -bottom-1 -right-1 bg-background border-2 border-white rounded-full p-1.5 text-[#0077b5] hover:scale-110 transition-transform shadow-md"
            >
              <Linkedin className="w-4 h-4 fill-current" />
            </a>
          )}
        </div>
        
        <div className="overflow-hidden flex-1">
          <h3 className="font-bold text-gray-900 leading-tight truncate text-base">
            {member.name}
          </h3>
          {/* Only show Role for Experts/Faculty */}
          {!isStudent && member.role && (
            <p className="text-xs text-blue-600 font-medium mt-0.5 truncate">
              {member.role}
            </p>
          )}
          <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
            <Building2 className="w-3 h-3" />
            <span className="truncate">{member.company}</span>
          </div>
        </div>
      </div>
    </Card>
  </motion.div>
);

// --- Section Header Component ---

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-10 text-center px-4 ">
    <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 text-gray-900">
      {title}
    </h2>
    {subtitle && (
      <p className="text-gray-600 text-sm md:text-base max-w-xl mx-auto">
        {subtitle}
      </p>
    )}
    <div className="h-1 w-12 bg-blue-500/40 mx-auto mt-4 rounded-full" />
  </div>
);

// --- Main Component ---

export function Jury() {
  const [mounted, setMounted] = React.useState(false);
  
  React.useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) return null;

  return (
    <div className="py-20 bg-gray-50 space-y-24">
      {/* Experts Section */}
      <section className="max-w-7xl mx-auto px-4">
        <SectionHeader 
          title="Jury & Industry Experts" 
          subtitle="Learn from and be evaluated by industry leaders" 
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {juryMembers.map((m, i) => (
            <MemberCard key={`jury-${i}`} member={m} index={i} />
          ))}
        </div>
      </section>

      {/* Faculty Section */}
      <section className="max-w-7xl mx-auto px-4">
        <SectionHeader 
          title="Faculty Coordinators" 
          subtitle="Mentorship from our academic experts" 
        />
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto gap-6">
          {facultyCoordinators.map((m, i) => (
            <MemberCard key={`fac-${i}`} member={m} index={i} />
          ))}
        </div>
      </section>

      {/* 3rd Year Leads */}
      <section className="max-w-7xl mx-auto px-4">
        <SectionHeader title="Lead Coordinators" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leadCoordinators.map((m, i) => (
            <MemberCard key={`lead-${i}`} member={m} index={i} isStudent />
          ))}
        </div>
      </section>

      {/* 2nd Year Associates */}
      <section className="max-w-7xl mx-auto px-4">
        <SectionHeader title="Associate Coordinators" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto gap-4">
          {associateCoordinators.map((m, i) => (
            <MemberCard key={`assoc-${i}`} member={m} index={i} isStudent />
          ))}
        </div>
      </section>
    </div>
  );
}
