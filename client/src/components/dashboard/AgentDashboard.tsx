import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Bot, 
  Settings, 
  BarChart3, 
  MessageSquare, 
  Send, 
  Copy, 
  ExternalLink,
  Zap,
  Clock,
  CheckCircle,
  Activity
} from "lucide-react";
import { motion } from "framer-motion";

interface Agent {
  id: string;
  name: string;
  type: string;
  status: "active" | "inactive" | "pending";
  description: string;
  capabilities: string[];
  createdAt: string;
}

interface AgentDashboardProps {
  agent?: Agent;
  isLoading?: boolean;
}

export default function AgentDashboard({ agent, isLoading = false }: AgentDashboardProps) {
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "agent"; content: string }[]>([
    { role: "agent", content: "Hello! I'm your AI agent. How can I help you today?" }
  ]);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    setChatMessages(prev => [...prev, { role: "user", content: chatInput }]);
    setChatInput("");
    
    // todo: remove mock functionality
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        role: "agent", 
        content: "I understand your request. I'm analyzing the information and will provide a comprehensive response shortly." 
      }]);
    }, 1000);
  };

  // todo: remove mock functionality
  const mockAgent: Agent = agent || {
    id: "agent-001",
    name: "Legal Receptionist AI",
    type: "AI Receptionist",
    status: "active",
    description: "An AI receptionist for law firms that handles appointment scheduling, client intake, and basic legal inquiries.",
    capabilities: [
      "Schedule consultations",
      "Answer legal FAQs",
      "Qualify leads",
      "Collect client information",
      "Send appointment reminders",
      "Handle after-hours inquiries"
    ],
    createdAt: "2024-01-15"
  };

  // todo: remove mock functionality
  const mockStats = {
    conversations: 1247,
    responseTime: "1.2s",
    satisfaction: "98%",
    uptime: "99.9%"
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black pt-20 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center py-24">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-white/10 border-t-white rounded-full animate-spin" />
              <Zap className="absolute inset-0 m-auto h-6 w-6 text-white" />
            </div>
            <p className="text-white/60 mt-6 text-lg">Generating your AI agent...</p>
            <p className="text-white/40 mt-2 text-sm">This usually takes 10-15 seconds</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-lg bg-white/10 flex items-center justify-center">
                <Bot className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{mockAgent.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="border-white/20 text-white/60">
                    {mockAgent.type}
                  </Badge>
                  <Badge className={
                    mockAgent.status === "active" 
                      ? "bg-green-500/20 text-green-400 border-green-500/30" 
                      : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                  }>
                    <div className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                      mockAgent.status === "active" ? "bg-green-400" : "bg-yellow-400"
                    }`} />
                    {mockAgent.status}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" data-testid="button-agent-settings">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button className="bg-white text-black hover:bg-white/90" data-testid="button-agent-deploy">
                <ExternalLink className="h-4 w-4 mr-2" />
                Deploy
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Conversations", value: mockStats.conversations.toLocaleString(), icon: MessageSquare },
              { label: "Avg Response", value: mockStats.responseTime, icon: Clock },
              { label: "Satisfaction", value: mockStats.satisfaction, icon: CheckCircle },
              { label: "Uptime", value: mockStats.uptime, icon: Activity }
            ].map((stat) => (
              <Card key={stat.label} className="bg-white/[0.03] border-white/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                    <stat.icon className="h-5 w-5 text-white/60" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-white/40">{stat.label}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="chat" className="space-y-6">
            <TabsList className="bg-white/5 border border-white/10">
              <TabsTrigger value="chat" className="data-[state=active]:bg-white data-[state=active]:text-black" data-testid="tab-chat">
                <MessageSquare className="h-4 w-4 mr-2" />
                Test Chat
              </TabsTrigger>
              <TabsTrigger value="capabilities" className="data-[state=active]:bg-white data-[state=active]:text-black" data-testid="tab-capabilities">
                <Zap className="h-4 w-4 mr-2" />
                Capabilities
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-white data-[state=active]:text-black" data-testid="tab-analytics">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chat" className="mt-6">
              <Card className="bg-white/[0.03] border-white/10 overflow-hidden">
                <div className="h-[400px] overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        msg.role === "user" 
                          ? "bg-white text-black" 
                          : "bg-white/10 text-white"
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 p-4">
                  <div className="flex gap-2">
                    <Input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      placeholder="Type a message to test your agent..."
                      className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                      data-testid="input-chat-message"
                    />
                    <Button onClick={handleSendMessage} className="bg-white text-black hover:bg-white/90" data-testid="button-send-message">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="capabilities" className="mt-6">
              <Card className="bg-white/[0.03] border-white/10 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Agent Capabilities</h3>
                <p className="text-white/60 mb-6">{mockAgent.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {mockAgent.capabilities.map((cap) => (
                    <div key={cap} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span className="text-white/80">{cap}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              <Card className="bg-white/[0.03] border-white/10 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Analytics Dashboard</h3>
                <div className="h-64 flex items-center justify-center border border-dashed border-white/20 rounded-lg">
                  <p className="text-white/40">Analytics visualization will appear here</p>
                </div>
              </Card>
            </TabsContent>
          </Tabs>

          <Card className="bg-white/[0.03] border-white/10 p-6 mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Embed Code</h3>
              <Button variant="ghost" size="sm" className="text-white/60 hover:text-white" data-testid="button-copy-embed">
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
            </div>
            <pre className="bg-black/50 rounded-lg p-4 overflow-x-auto text-sm text-white/60 font-mono">
              {`<script src="https://linkslap.io/embed/${mockAgent.id}.js"></script>\n<div id="linkslap-agent" data-agent="${mockAgent.id}"></div>`}
            </pre>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
