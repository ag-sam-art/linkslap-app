import { motion } from "framer-motion";
import { Bot, Search, MessageSquare, FileText, Users, Zap } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Receptionist",
    description: "Handle customer inquiries, schedule appointments, and provide 24/7 support automatically."
  },
  {
    icon: Search,
    title: "Lead Finder",
    description: "Identify and qualify potential customers from various sources with intelligent filtering."
  },
  {
    icon: FileText,
    title: "Researcher",
    description: "Gather, analyze, and summarize information from across the web in minutes."
  },
  {
    icon: MessageSquare,
    title: "Custom Assistant",
    description: "Create personalized AI assistants tailored to your specific business needs."
  },
  {
    icon: Users,
    title: "Team Coordinator",
    description: "Automate team communications, task assignments, and project updates."
  },
  {
    icon: Zap,
    title: "Instant Deploy",
    description: "Deploy your AI agents instantly with one click. No infrastructure needed."
  }
];

export default function Features() {
  return (
    <section className="relative py-24 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Endless Possibilities
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Create any type of AI agent you can imagine. From customer service to research, 
            the possibilities are limitless.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative p-6 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300"
              data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-white/5 to-transparent" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white/10 mb-4 group-hover:bg-white/15 transition-colors duration-300">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-white/50">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
