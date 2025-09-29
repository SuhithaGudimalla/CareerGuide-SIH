import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import TimelineWidget from "@/components/TimelineWidget";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import { 
  Brain, 
  TreePine, 
  TrendingUp, 
  Award, 
  MapPin, 
  Calendar,
  Users, 
  MessageSquare,
  ArrowRight,
  CheckCircle,
  Target,
  BookOpen
} from "lucide-react";

interface Profile {
  id: string;
  full_name: string | null;
  stream: string | null;
  current_class: string | null;
  state: string | null;
  city: string | null;
  district: string | null;
  category: string | null;
  academic_interests: string[] | null;
}

interface QuizItem { stream: string; percentage: number; description: string; }

const Index = () => {
  const features = [
    {
      icon: Brain,
      title: "Aptitude Assessment",
      description: "Discover your strengths with our comprehensive quiz",
      href: "/quiz",
      color: "text-primary"
    },
    {
      icon: TreePine,
      title: "Career Pathways",
      description: "Explore interactive career trees and possibilities",
      href: "/career-tree",
      color: "text-accent"
    },
    {
      icon: TrendingUp,
      title: "Rank Predictor",
      description: "Predict your college admissions based on ranks",
      href: "/rank-predictor",
      color: "text-warning"
    },
    {
      icon: Award,
      title: "Scholarship Finder",
      description: "Find scholarships tailored to your profile",
      href: "/scholarships",
      color: "text-success"
    },
    {
      icon: MapPin,
      title: "College Directory",
      description: "Discover colleges near you with detailed information",
      href: "/colleges",
      color: "text-primary"
    },
    {
      icon: Calendar,
      title: "Timeline Tracker",
      description: "Never miss important deadlines and exam dates",
      href: "/timeline",
      color: "text-warning"
    },
    {
      icon: MessageSquare,
      title: "AI Mentor",
      description: "Get personalized guidance from our AI assistant",
      href: "/ai-mentor",
      color: "text-accent"
    }
  ];

  const stats = [
    { label: "Students Guided", value: "10,000+" },
    { label: "Career Paths", value: "500+" },
    { label: "Colleges Listed", value: "2,000+" },
    { label: "Scholarships", value: "1,500+" }
  ];

  // Personalized section state
  const [profile, setProfile] = useState<Profile | null>(null);
  const [lastQuiz, setLastQuiz] = useState<QuizItem[] | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data: session } = await supabase.auth.getSession();
      const userId = session.session?.user?.id;
      if (!userId) return;

      const { data: prof } = await supabase
        .from("profiles")
        .select("id, full_name, stream, current_class, state, city, district, category, academic_interests")
        .eq("id", userId)
        .single();
      if (prof) setProfile(prof as Profile);

      const { data: quizRows } = await supabase
        .from("user_quiz_results")
        .select("recommended_streams, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(1);
      if (quizRows && quizRows[0]) setLastQuiz(quizRows[0].recommended_streams as QuizItem[]);
    };
    load();
  }, []);

  // Simple client-side recommendation shortcuts
  const topStream = useMemo(() => {
    if (lastQuiz && lastQuiz.length) return lastQuiz[0].stream;
    return profile?.stream ?? null;
  }, [lastQuiz, profile]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 text-primary-foreground">
        <div className="container relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Shape Your Future with
              <span className="block bg-gradient-to-r from-white to-accent-foreground bg-clip-text text-transparent">
                Informed Decisions
              </span>
            </h1>
            <p className="mb-8 text-xl text-blue-100 sm:text-2xl">
              Empowering students in rural & semi-urban areas with comprehensive career guidance
              after Class 10/12
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="text-lg">
                <Link to="/quiz">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg border-white/20 text-white hover:bg-white/10">
                <Link to="/parent-mode">
                  For Parents
                  <Users className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold">The Challenge We Address</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Many students in rural and semi-urban areas lack access to quality career guidance, 
              leading to uninformed decisions about their academic and professional future.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <div className="mb-4 p-3 rounded-full bg-destructive/10">
                  <Target className="h-8 w-8 text-destructive" />
                </div>
                <h3 className="font-semibold mb-2">Limited Information</h3>
                <p className="text-sm text-muted-foreground">
                  Lack of comprehensive career information and guidance
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="mb-4 p-3 rounded-full bg-warning/10">
                  <BookOpen className="h-8 w-8 text-warning" />
                </div>
                <h3 className="font-semibold mb-2">Poor Decisions</h3>
                <p className="text-sm text-muted-foreground">
                  Students often choose streams without understanding implications
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="mb-4 p-3 rounded-full bg-success/10">
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
                <h3 className="font-semibold mb-2">Our Solution</h3>
                <p className="text-sm text-muted-foreground">
                  Comprehensive, accessible, and personalized career guidance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Comprehensive Career Tools</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to make informed career decisions in one platform
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="group hover:shadow-elegant transition-all duration-300 bg-gradient-card border-0">
                  <CardHeader>
                    <div className={`mb-2 inline-flex p-3 rounded-lg bg-primary/10 w-fit`}>
                      <Icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Link to={feature.href}>
                        Explore Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Widget Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          {profile && (
            <div className="mb-10">
              <Card className="bg-gradient-card border-0 shadow-elegant">
                <CardHeader>
                  <CardTitle className="text-2xl">Personalized for You{profile.full_name ? `, ${profile.full_name}` : ''}</CardTitle>
                  <CardDescription>
                    Recommendations based on your profile{topStream ? ` and ${topStream}` : ''}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Recommended Exams & Admissions</CardTitle>
                        <CardDescription>Filter the full timeline for more</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-sm text-muted-foreground">
                          {topStream ? `Try JEE/NEET/JKBOPEE for Science, Banking/SSC for Commerce, UPSC/JKPSC for Arts.` : `Take the quiz to unlock precise suggestions.`}
                        </div>
                        <div className="mt-3">
                          <Button asChild variant="outline" size="sm">
                            <Link to="/timeline">View timeline</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Colleges Near You</CardTitle>
                        <CardDescription>{profile.city || profile.district || profile.state ? `${profile.city || profile.district || profile.state}` : 'Set your location in profile'}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-sm text-muted-foreground">
                          We’ll prioritize colleges in your region from the directory.
                        </div>
                        <div className="mt-3">
                          <Button asChild variant="outline" size="sm">
                            <Link to="/colleges">Find colleges</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Career Paths</CardTitle>
                        <CardDescription>{topStream ? topStream : 'Take the quiz to personalize'}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-sm text-muted-foreground">
                          Explore the tree to see degrees and roles aligned to your stream.
                        </div>
                        <div className="mt-3">
                          <Button asChild variant="outline" size="sm">
                            <Link to="/career-tree">Explore careers</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Study Materials</CardTitle>
                        <CardDescription>Curated by stream and class</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-sm text-muted-foreground">
                          We’ll suggest notes and practice sets tailored to your stream and class.
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Stay Updated with Important Dates</h2>
            <p className="text-lg text-muted-foreground">
              Never miss critical deadlines for exams, admissions, and scholarships
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <TimelineWidget />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="mb-2 text-3xl font-bold">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Ready to Start Your Journey?</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join thousands of students who have discovered their perfect career path
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg">
                <Link to="/quiz">
                  Take Aptitude Quiz
                  <Brain className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg">
                <Link to="/career-tree">
                  Explore Careers
                  <TreePine className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;