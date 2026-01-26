"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { User, Building2 } from "lucide-react";
import { Card } from "@/components/ui/Card";

const juryMembers = [
  {
    name: "Mr. Madhusudhan",
    role: "Senior Manager, Product Management, AI SoC",
    company: "Intel, Bangalore",
  },
  {
    name: "Dr. Srinivasan Aruchamy",
    role: "Principal Scientist",
    company: "CSIR-CMERI",
  },
  {
    name: "Mr. Azad Sheriff",
    role: "Director / Software Architect",
    company: "Octa, Bangalore",
  },
  {
    name: "Dr. C. S. Saravana Kumar",
    role: "Senior Software Architect",
    company: "Bosch Global Software Technologies",
  },
  {
    name: "Ms. Usha Rengaraju",
    role: "Kaggle Grandmaster, Head of Research",
    company: "Exa Protocol",
  },
];

export function Jury() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="jury" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="3xl md:text-4xl font-bold text-foreground mb-4">
            Jury & Industry Experts
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn from and be evaluated by industry leaders and domain experts
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {juryMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-sm text-primary mb-1">{member.role}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Building2 className="w-3 h-3" />
                      {member.company}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

