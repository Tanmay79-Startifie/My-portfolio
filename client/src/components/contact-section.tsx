import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Github, Linkedin, Twitter, Mail, Send } from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error sending message",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Please fill in all fields",
        description: "All fields are required to send your message.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/tanmay-singhal" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/tanmay-singhal" },
    { icon: Twitter, label: "Twitter", href: "https://twitter.com/tanmay_dev" },
    { icon: Mail, label: "Email", href: "mailto:tanmay@example.com" }
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 relative overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6" data-testid="contact-heading">
            <span className="text-primary">&lt;</span>Contact<span className="text-primary">/&gt;</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="contact-description">
            Ready to collaborate? Let's build something amazing together. Drop me a message and let's start the conversation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="terminal p-6" data-testid="contact-form-container">
            <div className="terminal-header">
              <div className="terminal-dot dot-red"></div>
              <div className="terminal-dot dot-yellow"></div>
              <div className="terminal-dot dot-green"></div>
              <span className="text-muted-foreground ml-2">contact@form:~$</span>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-6 relative z-10">
              <div>
                <Label htmlFor="name" className="block text-sm font-medium text-foreground mb-2 font-mono">
                  $ echo "Your Name"
                </Label>
                <Input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  placeholder="Enter your name..."
                  data-testid="input-name"
                />
              </div>

              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-foreground mb-2 font-mono">
                  $ cat email.txt
                </Label>
                <Input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  placeholder="your.email@domain.com"
                  data-testid="input-email"
                />
              </div>

              <div>
                <Label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2 font-mono">
                  $ ls projects/
                </Label>
                <Input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => handleInputChange("subject", e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  placeholder="Project subject or topic..."
                  data-testid="input-subject"
                />
              </div>

              <div>
                <Label htmlFor="message" className="block text-sm font-medium text-foreground mb-2 font-mono">
                  $ vim message.md
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground resize-none"
                  placeholder="Tell me about your project, ideas, or just say hello..."
                  data-testid="textarea-message"
                />
              </div>

              <Button
                type="submit"
                disabled={contactMutation.isPending}
                className="w-full bg-primary text-primary-foreground px-6 py-4 font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 glow"
                data-testid="button-send-message"
              >
                <Send className="w-4 h-4 mr-2" />
                {contactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="terminal p-6" data-testid="contact-info-terminal">
              <div className="terminal-header">
                <div className="terminal-dot dot-red"></div>
                <div className="terminal-dot dot-yellow"></div>
                <div className="terminal-dot dot-green"></div>
                <span className="text-muted-foreground ml-2">social@links:~$</span>
              </div>
              <div className="p-6 space-y-6 relative z-10">
                <div className="font-mono text-sm space-y-2">
                  <div className="text-secondary">$ cat contact_info.json</div>
                  <div className="text-primary ml-4">{"{"}</div>
                  <div className="ml-8 text-muted-foreground">"email": "<span className="text-primary">tanmay@example.com</span>",</div>
                  <div className="ml-8 text-muted-foreground">"location": "<span className="text-secondary">India</span>",</div>
                  <div className="ml-8 text-muted-foreground">"availability": "<span className="text-chart-2">Open for projects</span>",</div>
                  <div className="ml-8 text-muted-foreground">"response_time": "<span className="text-chart-4">24 hours</span>"</div>
                  <div className="text-primary ml-4">{"}"}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="terminal p-4 text-center hover:scale-105 transition-all duration-300 hover:border-primary group"
                  data-testid={`social-link-${link.label.toLowerCase()}`}
                >
                  <link.icon className="text-2xl text-muted-foreground group-hover:text-primary transition-colors mb-2 mx-auto" />
                  <div className="text-sm font-mono text-muted-foreground group-hover:text-foreground">
                    {link.label}
                  </div>
                </a>
              ))}
            </div>

            <div className="terminal p-6" data-testid="status-terminal">
              <div className="font-mono text-sm space-y-2">
                <div className="text-secondary">$ uptime</div>
                <div className="text-muted-foreground">Status: <span className="text-chart-2">● Online</span></div>
                <div className="text-muted-foreground">Projects: <span className="text-primary">Always accepting new challenges</span></div>
                <div className="text-muted-foreground">Coffee: <span className="text-chart-4">Currently brewing ☕</span></div>
                <div className="text-muted-foreground">Mode: <span className="text-chart-5">Creative & Collaborative</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
