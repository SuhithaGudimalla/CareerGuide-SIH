import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Users, TrendingUp, GraduationCap, IndianRupee, Award, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const ParentMode = () => {
  const salaryComparisons = [
    { education: "Class 10", avgSalary: "₹1.5-3 LPA", percentage: 20 },
    { education: "Class 12", avgSalary: "₹2-4 LPA", percentage: 35 },
    { education: "Graduation", avgSalary: "₹4-8 LPA", percentage: 65 },
    { education: "Post-Graduation", avgSalary: "₹6-15 LPA", percentage: 85 },
    { education: "Professional Degree", avgSalary: "₹8-25 LPA", percentage: 100 }
  ];

  const careerOutcomes = [
    {
      stream: "Science (PCM)",
      careers: ["Engineer", "Doctor", "Scientist", "Researcher"],
      avgSalary: "₹8-25 LPA",
      growth: "High",
      stability: "Very High"
    },
    {
      stream: "Science (PCB)",
      careers: ["Doctor", "Pharmacist", "Nurse", "Lab Technician"],
      avgSalary: "₹6-30 LPA",
      growth: "Very High",
      stability: "Very High"
    },
    {
      stream: "Commerce",
      careers: ["CA", "Manager", "Banker", "Analyst"],
      avgSalary: "₹5-20 LPA",
      growth: "High",
      stability: "High"
    },
    {
      stream: "Arts",
      careers: ["Teacher", "Civil Servant", "Journalist", "Lawyer"],
      avgSalary: "₹4-15 LPA",
      growth: "Medium",
      stability: "High"
    }
  ];

  const whyEducationMatters = [
    {
      icon: IndianRupee,
      title: "Higher Income Potential",
      description: "Graduates earn 3-5x more than those who stop after Class 12",
      color: "text-success"
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Better opportunities for promotions and leadership roles",
      color: "text-primary"
    },
    {
      icon: Award,
      title: "Job Security",
      description: "Educated professionals have more stable employment",
      color: "text-accent"
    },
    {
      icon: BookOpen,
      title: "Knowledge & Skills",
      description: "Critical thinking and problem-solving abilities",
      color: "text-warning"
    }
  ];

  return (
    <Layout>
      <div className="container py-12">
        <div className="mx-auto max-w-6xl">
          {/* Hero Section for Parents */}
          <div className="text-center mb-12">
            <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">For Parents</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Understanding the importance of higher education and how it impacts 
              your child's future career prospects and earning potential
            </p>
          </div>

          {/* Why Education Matters */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Why Higher Education Matters</h2>
              <p className="text-lg text-muted-foreground">
                The benefits of continuing education beyond Class 12
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyEducationMatters.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-elegant transition-all duration-300">
                    <CardHeader>
                      <div className={`inline-flex p-3 rounded-full bg-primary/10 mb-4 ${benefit.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-lg">{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {benefit.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Salary Progression */}
          <section className="mb-16">
            <Card className="bg-gradient-card border-0 shadow-elegant">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Education vs Income Potential</CardTitle>
                <CardDescription className="text-lg">
                  See how education level directly impacts earning potential
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {salaryComparisons.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="font-medium">{item.education}</div>
                        <div className="text-success font-semibold">{item.avgSalary}</div>
                      </div>
                      <Progress value={item.percentage} className="h-3" />
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-success/10 rounded-lg">
                  <p className="text-center text-sm">
                    <strong>Key Insight:</strong> A graduate typically earns 
                    <span className="text-success font-semibold"> 3-5 times more</span> 
                    than someone who stops after Class 12
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Stream-wise Career Outcomes */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Career Outcomes by Stream</h2>
              <p className="text-lg text-muted-foreground">
                Understanding different career paths and their prospects
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {careerOutcomes.map((stream, index) => (
                <Card key={index} className="hover:shadow-elegant transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">{stream.stream}</CardTitle>
                    <CardDescription>
                      Average Salary: <span className="text-success font-semibold">{stream.avgSalary}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Popular Careers:</h4>
                        <div className="flex flex-wrap gap-1">
                          {stream.careers.map((career, idx) => (
                            <span key={idx} className="px-2 py-1 bg-muted rounded-md text-sm">
                              {career}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-medium text-muted-foreground">Career Growth</p>
                          <p className={`font-semibold ${
                            stream.growth === 'Very High' ? 'text-success' :
                            stream.growth === 'High' ? 'text-primary' : 'text-warning'
                          }`}>{stream.growth}</p>
                        </div>
                        <div>
                          <p className="font-medium text-muted-foreground">Job Stability</p>
                          <p className={`font-semibold ${
                            stream.stability === 'Very High' ? 'text-success' :
                            stream.stability === 'High' ? 'text-primary' : 'text-warning'
                          }`}>{stream.stability}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Investment in Education */}
          <section className="mb-16">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8">
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-4">Education as an Investment</h3>
                  <div className="grid md:grid-cols-3 gap-8 mt-8">
                    <div>
                      <div className="text-3xl font-bold mb-2">₹2-5L</div>
                      <p className="text-blue-100">Average education cost</p>
                    </div>
                    <div>
                      <div className="text-3xl font-bold mb-2">₹50L+</div>
                      <p className="text-blue-100">Lifetime earning increase</p>
                    </div>
                    <div>
                      <div className="text-3xl font-bold mb-2">10:1</div>
                      <p className="text-blue-100">Return on investment</p>
                    </div>
                  </div>
                  <p className="mt-6 text-lg text-blue-100">
                    Every rupee spent on your child's education returns ₹10 over their lifetime
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* How to Support Your Child */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">How You Can Support Your Child</h2>
              <p className="text-lg text-muted-foreground">
                Simple steps to guide your child towards the right career path
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="text-center">
                <CardHeader>
                  <div className="inline-flex p-3 rounded-full bg-accent/10 mb-4">
                    <GraduationCap className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle>Explore Together</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Use our career exploration tools together with your child
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/career-tree">Explore Careers</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="inline-flex p-3 rounded-full bg-primary/10 mb-4">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Find Financial Aid</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Discover scholarships and financial assistance programs
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/scholarships">Find Scholarships</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="inline-flex p-3 rounded-full bg-success/10 mb-4">
                    <TrendingUp className="h-6 w-6 text-success" />
                  </div>
                  <CardTitle>Plan Ahead</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Use our rank predictor to understand admission requirements
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/rank-predictor">Check Ranks</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Call to Action */}
          <div className="text-center">
            <Card className="bg-gradient-card border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Start Your Child's Journey Today</h3>
                <p className="text-lg text-muted-foreground mb-6">
                  Help them discover their potential and choose the right career path
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg">
                    <Link to="/quiz">
                      Take Aptitude Quiz
                      <GraduationCap className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/ai-mentor">
                      Chat with AI Mentor
                      <Users className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ParentMode;