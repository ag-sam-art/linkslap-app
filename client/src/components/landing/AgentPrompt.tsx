import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, ArrowRight, Bot, Search, FileText, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

interface AgentPromptProps {
  onSubmit?: (prompt: string) => void;
  isLoading?: boolean;
}

const examples = [
  {
    icon: Bot,
    title: "AI Receptionist",
    prompt: "Create an AI receptionist for my dental clinic that can schedule appointments, answer FAQs about services, and handle patient inquiries 24/7"
  },
  {
    icon: Search,
    title: "Lead Finder",
    prompt: "Build a lead finder agent that identifies potential B2B clients in the SaaS industry, qualifies them based on company size and funding, and extracts contact information"
  },
  {
    icon: FileText,
    title: "Researcher",
    prompt: "Create a research assistant that can analyze competitor websites, summarize industry reports, and compile weekly market trend summaries"
  },
  {
    icon: MessageSquare,
    title: "Support Agent",
    prompt: "Build a customer support agent for my e-commerce store that handles order inquiries, processes returns, and provides product recommendations"
  }
];

export default function AgentPrompt({ onSubmit, isLoading = false }: AgentPromptProps) {
  const [prompt, setPrompt] = useState("");
  const maxLength = 1000;

  const handleSubmit = () => {
    if (prompt.trim()) {
      onSubmit?.(prompt);
      console.log("Agent prompt submitted:", prompt);
    }
  };

  const handleExampleClick = (examplePrompt: string) => {
    setPrompt(examplePrompt);
  };

  return (
    <section className="relative py-24 bg-black" id="create">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 mb-6">
            <Sparkles className="h-4 w-4 text-white" />
            <span className="text-sm text-white/80">Create Your Agent</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            What Agent Do You Need?
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Describe your ideal AI agent in plain English. Be as specific as you want - 
            our AI will understand and build exactly what you need.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="relative rounded-lg border border-white/20 bg-white/[0.03] p-1 focus-within:border-white/40 focus-within:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300">
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value.slice(0, maxLength))}
              placeholder="Example: Create an AI receptionist for my law firm that can schedule consultations, answer basic legal FAQs, qualify leads, and collect client information before their first meeting..."
              className="min-h-[200px] bg-transparent border-0 text-white placeholder:text-white/30 focus-visible:ring-0 resize-none text-base"
              data-testid="input-agent-prompt"
            />
            <div className="flex items-center justify-between px-3 py-2 border-t border-white/10">
              <span className="text-sm text-white/40">
                {prompt.length}/{maxLength}
              </span>
              <Button
                onClick={handleSubmit}
                disabled={!prompt.trim() || isLoading}
                className="bg-white text-black hover:bg-white/90 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 disabled:opacity-50"
                data-testid="button-generate-agent"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Agent
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8"
        >
          <p className="text-sm text-white/40 text-center mb-4">Or try one of these examples:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {examples.map((example) => (
              <button
                key={example.title}
                onClick={() => handleExampleClick(example.prompt)}
                className="flex items-start gap-3 p-4 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 text-left group"
                data-testid={`button-example-${example.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/15 transition-colors">
                  <example.icon className="h-5 w-5 text-white/70" />
                </div>
                <div>
                  <h4 className="font-medium text-white mb-1">{example.title}</h4>
                  <p className="text-sm text-white/40 line-clamp-2">{example.prompt}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
