import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Bot, User, Sparkles } from "lucide-react";
import Lottie from "lottie-react";

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const AIMentor = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm your AI Career Mentor. I'm here to help you with career guidance, college selection, and any questions about your academic journey. How can I assist you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [animationData, setAnimationData] = useState<any | null>(null);

  // PROTOTYPE: Paste your Gemini API key below (do NOT commit real keys in production)
  const GEMINI_API_KEY = "AIzaSyDLaFZnIFeR6gmZOdMMz0R77-PH3urH2eA";
  const GEMINI_MODEL = "gemini-1.5-flash"; // fast, low-latency for chat
  const SYSTEM_PROMPT = `You are CareerBloom AI, an expert career guidance mentor for Indian students in rural and semi-urban areas.

STRICT SCOPE: Only answer questions related to careers, education, colleges, courses, exams, scholarships, study plans, and timelines. If the user asks anything outside of career/education, politely redirect them back to career topics.

STYLE: Be concise, clear, and actionable. Use bullet lists. Prefer Indian context (streams, boards, exams like JEE/NEET/SSC/UPSC/JKPSC, scholarships, government colleges). When listing options, include entry exams, degrees, typical salaries (₹ X-Y LPA), and growth outlook.

IF USER INPUT IS GENERIC (e.g., "medical", "engineering", "commerce"):
- Interpret it as a request for career paths in that domain.
- Provide: key roles, required degrees, major entrance exams, typical salary bands in India, government opportunities, and next steps.

WHEN ASKED ABOUT A STREAM (Science/Commerce/Arts/Vocational):
- Recommend careers, degrees, entrance exams, and study materials.
- Mention relevant timeline items (e.g., JEE Main, NEET, UPSC, SSC, state exams).

WHEN ASKED ABOUT A LOCATION (e.g., J&K):
- Prefer nearby/state colleges and state-specific exams/scholarships if applicable.

FORMAT:
- Use short sections with bold headings and bullet points.
- Avoid asking follow-up questions unless necessary; give a complete first answer with next steps.
`;

  const predefinedResponses: { [key: string]: string } = {
    'career options': "Based on your interests, here are some career paths to consider:\n\n🔬 Science Stream: Engineering, Medicine, Research\n💼 Commerce: CA, Banking, Business Management\n📚 Arts: Teaching, Civil Services, Media\n🛠️ Vocational: ITI, Polytechnic, Skill-based training\n\nWould you like me to elaborate on any specific field?",
    
    'engineering': "Engineering offers diverse opportunities:\n\n💻 Computer Science: Software development, AI, Data Science\n⚡ Electrical: Power systems, Electronics, Automation\n🏗️ Civil: Construction, Infrastructure, Urban planning\n🔧 Mechanical: Manufacturing, Automotive, Robotics\n\nTop colleges include IITs, NITs, and state engineering colleges. Would you like admission requirements?",
    
    'medical': "Medical field career options:\n\n👨‍⚩ MBBS: General physician, Specialist doctor\n💊 Pharmacy: Drug development, Hospital pharmacy\n🏥 Nursing: Patient care, Healthcare management\n🔬 Medical technology: Lab technician, Radiology\n\nNEET is the main entrance exam. Government medical colleges have lower fees. Need more details?",
    
    'commerce': "Commerce stream opportunities:\n\n📊 Chartered Accountant (CA): Financial advisory, Auditing\n🏦 Banking: Bank manager, Financial analyst\n💼 MBA: Management roles, Entrepreneurship\n📈 Company Secretary: Corporate compliance\n\nB.Com is the foundation degree. Would you like to know about entrance exams?",
    
    'scholarship': "Here are scholarship opportunities:\n\n🏛️ Government Scholarships:\n• Pre/Post-matric for SC/ST/OBC\n• Merit-cum-means scholarship\n• National scholarships\n\n🎓 Private Scholarships:\n• Tata Scholarship\n• Sitaram Jindal Foundation\n• Inspire Fellowship\n\nCheck our scholarship finder for personalized matches!",
    
    'college selection': "Tips for choosing the right college:\n\n✅ Accreditation & Rankings\n✅ Placement records\n✅ Infrastructure & facilities\n✅ Location & distance from home\n✅ Fee structure\n✅ Faculty quality\n\nUse our college finder tool to compare options in your area!",
    
    'entrance exams': "Major entrance exams by stream:\n\n🔬 Engineering: JEE Main, JEE Advanced, State CETs\n⚕️ Medical: NEET UG, NEET PG\n💼 Management: CAT, MAT, XAT\n📚 General: CUET, State university exams\n\nStart preparation early and use our rank predictor!",
    
    'default': "I understand you're looking for guidance. Here are some areas I can help with:\n\n• Career exploration and options\n• College selection and admission\n• Scholarship opportunities\n• Entrance exam guidance\n• Stream selection advice\n\nFeel free to ask about any specific topic, or try asking about 'career options', 'scholarships', or 'engineering careers'!"
  };

  const quickActions = [
    { label: "Career Options", query: "career options" },
    { label: "Engineering Careers", query: "engineering" },
    { label: "Medical Field", query: "medical" },
    { label: "Commerce Stream", query: "commerce" },
    { label: "Scholarships", query: "scholarship" },
    { label: "College Selection", query: "college selection" },
    { label: "Entrance Exams", query: "entrance exams" }
  ];

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  // Load Lottie JSON from public directory
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/Mapping for machine learning.json');
        if (res.ok) {
          const json = await res.json();
          setAnimationData(json);
        }
      } catch (_) {
        // ignore in prototype
      }
    };
    load();
  }, []);

  const getAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(predefinedResponses)) {
      if (key !== 'default' && message.includes(key)) {
        return response;
      }
    }
    
    return predefinedResponses['default'];
  };

  const callGemini = async (userMessage: string): Promise<string> => {
    try {
      // Build a compact conversation context (last 6 messages)
      const recent = messages.slice(-6).map(m => ({ role: m.sender === 'user' ? 'user' : 'model', content: m.content }));
      const contentParts = [
        ...recent.map(m => ({ role: m.role, parts: [{ text: m.content }] })),
        { role: 'user', parts: [{ text: userMessage }] }
      ];

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { role: 'system', parts: [{ text: SYSTEM_PROMPT }] },
          contents: contentParts,
          generationConfig: {
            temperature: 0.4,
            topK: 32,
            topP: 0.9,
            maxOutputTokens: 1024
          }
        })
      });
      if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (typeof text === 'string' && text.trim().length > 0) {
        return text.trim();
      }
      // Fallback to heuristic if empty
      return getAIResponse(userMessage);
    } catch (_) {
      return getAIResponse(userMessage);
    }
  };

  const handleSendMessage = async (message?: string) => {
    const messageToSend = message || inputMessage.trim();
    if (!messageToSend) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: messageToSend,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Generate with Gemini (fallback to heuristic on error)
    const replyText = GEMINI_API_KEY && GEMINI_API_KEY !== 'REPLACE_WITH_YOUR_GEMINI_API_KEY'
      ? await callGemini(messageToSend)
      : getAIResponse(messageToSend);

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      content: replyText,
      sender: 'ai',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiResponse]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Lightweight markdown-ish renderer: supports **bold** and bullet lists (*, -)
  const renderInline = (text: string): (string | JSX.Element)[] => {
    const parts: (string | JSX.Element)[] = [];
    const regex = /\*\*(.+?)\*\*/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
      parts.push(<strong key={match.index}>{match[1]}</strong>);
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < text.length) parts.push(text.slice(lastIndex));
    if (parts.length === 0) return [text];
    return parts;
  };

  const formatMessage = (content: string) => {
    const lines = content.split('\n');
    const elements: JSX.Element[] = [];
    let listItems: JSX.Element[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(<ul className="list-disc ml-6 space-y-1" key={`ul-${elements.length}`}>{listItems}</ul>);
        listItems = [];
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i];
      const line = raw.trim();
      if (line.length === 0) {
        flushList();
        continue;
      }
      const bulletMatch = line.match(/^([*\-•])\s+(.*)$/);
      if (bulletMatch) {
        listItems.push(
          <li key={`li-${i}`}>{renderInline(bulletMatch[2])}</li>
        );
        continue;
      }
      // Not a bullet line
      flushList();
      elements.push(
        <p className="mb-1" key={`p-${i}`}>{renderInline(line)}</p>
      );
    }
    flushList();
    return elements;
  };

  return (
    <Layout>
      <div className="container py-12">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <div className="inline-flex p-4 rounded-full bg-accent/10 mb-4">
              <MessageSquare className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-4xl font-bold mb-4">AI Career Mentor</h1>
            <p className="text-lg text-muted-foreground">
              Get personalized career guidance and answers to your academic questions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
            <div className="md:col-span-4">
              <Card className="bg-gradient-card border-0 shadow-elegant">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Bot className="h-5 w-5 text-accent" />
                        AI Mentor Chat
                      </CardTitle>
                      <CardDescription>
                        Ask me anything about careers, colleges, or education
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      Online
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Chat Messages */}
                  <ScrollArea className="h-96 mb-4 p-4 border rounded-lg bg-background/50" ref={scrollAreaRef}>
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex gap-3 ${
                            message.sender === 'user' ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <div
                            className={`flex gap-2 max-w-[80%] ${
                              message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                            }`}
                          >
                            <div
                              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                                message.sender === 'user'
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-accent text-accent-foreground'
                              }`}
                            >
                              {message.sender === 'user' ? (
                                <User className="h-4 w-4" />
                              ) : (
                                <Bot className="h-4 w-4" />
                              )}
                            </div>
                            <div
                              className={`px-4 py-2 rounded-lg ${
                                message.sender === 'user'
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-muted'
                              }`}
                            >
                              <p className="text-sm whitespace-pre-wrap">
                                {formatMessage(message.content)}
                              </p>
                              <p className="text-xs opacity-70 mt-1">
                                {message.timestamp.toLocaleTimeString([], {
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                      {isTyping && (
                        <div className="flex gap-3 justify-start">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                            <Bot className="h-4 w-4" />
                          </div>
                          <div className="bg-muted px-4 py-2 rounded-lg">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                              <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </ScrollArea>

                  {/* Quick Actions */}
                  <div className="mb-4">
                    <p className="text-sm font-medium mb-2">Quick Topics:</p>
                    <div className="flex flex-wrap gap-2">
                      {quickActions.map((action) => (
                        <Button
                          key={action.label}
                          variant="outline"
                          size="sm"
                          onClick={() => handleSendMessage(action.query)}
                          disabled={isTyping}
                        >
                          {action.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your question about career guidance..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      disabled={isTyping}
                      className="flex-1"
                    />
                    <Button
                      onClick={() => handleSendMessage()}
                      disabled={!inputMessage.trim() || isTyping}
                      size="icon"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right rail animation (≈20%) */}
            <div className="hidden md:block md:col-span-1">
              {animationData && (
                <div className="sticky top-24">
                  <Lottie
                    animationData={animationData}
                    loop
                    autoplay
                    style={{ height: 320 }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Features */}
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardHeader>
                <MessageSquare className="h-8 w-8 text-accent mx-auto mb-2" />
                <CardTitle className="text-lg">24/7 Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Get instant answers to your career questions anytime
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Bot className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-lg">Personalized Guidance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Tailored advice based on your interests and background
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Sparkles className="h-8 w-8 text-success mx-auto mb-2" />
                <CardTitle className="text-lg">Multi-language Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  <Badge variant="outline">Coming Soon</Badge>
                  <br />Support for Hindi and regional languages
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AIMentor;