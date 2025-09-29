import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useState, useEffect } from "react";
import { CheckCircle, Brain, RotateCcw } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Question {
  id: number;
  question: string;
  options: string[];
  category: 'logical' | 'verbal' | 'numerical' | 'spatial';
}

interface Result {
  stream: string;
  percentage: number;
  description: string;
  color: string;
}

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "You enjoy working with numbers and solving mathematical problems.",
      options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
      category: 'numerical'
    },
    {
      id: 2,  
      question: "You find it easy to express your thoughts in writing.",
      options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
      category: 'verbal'
    },
    {
      id: 3,
      question: "You prefer practical, hands-on activities over theoretical discussions.",
      options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
      category: 'spatial'
    },
    {
      id: 4,
      question: "You can easily identify patterns and sequences in data.",
      options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
      category: 'logical'
    },
    {
      id: 5,
      question: "You enjoy reading literature and analyzing texts.",
      options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
      category: 'verbal'
    },
    {
      id: 6,
      question: "You are good at visualizing 3D objects and spatial relationships.",
      options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
      category: 'spatial'
    },
    {
      id: 7,
      question: "You enjoy conducting experiments and testing hypotheses.",
      options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
      category: 'logical'
    },
    {
      id: 8,
      question: "You are interested in understanding how society and economy work.",
      options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"],
      category: 'verbal'
    }
  ];

  const calculateResults = (): Result[] => {
    const scores = { numerical: 0, verbal: 0, logical: 0, spatial: 0 };
    
    questions.forEach((question, index) => {
      const answer = answers[index] || 2;
      const score = 5 - answer; // Reverse scoring (0-4 scale)
      scores[question.category] += score;
    });

    const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
    
    const results: Result[] = [
      {
        stream: "Science (PCM/PCB)",
        percentage: Math.round(((scores.numerical + scores.logical) / total) * 100),
        description: "Strong analytical and problem-solving abilities",
        color: "text-primary"
      },
      {
        stream: "Commerce",
        percentage: Math.round(((scores.numerical + scores.verbal) / total) * 100),
        description: "Good with numbers and communication",
        color: "text-success"
      },
      {
        stream: "Arts/Humanities",
        percentage: Math.round((scores.verbal / total) * 100),
        description: "Excellent verbal and creative skills",
        color: "text-warning"
      },
      {
        stream: "Vocational/Technical",
        percentage: Math.round(((scores.spatial + scores.logical) / total) * 100),
        description: "Practical and hands-on approach",
        color: "text-accent"
      }
    ];

    return results.sort((a, b) => b.percentage - a.percentage);
  };

  // Save quiz results for logged-in users
  const saveResults = async (results: Result[]) => {
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user?.id;
    if (!userId) return; // not logged in; skip

    const payload = {
      quiz_answers: questions.map((q, index) => ({ id: q.id, category: q.category, answerIndex: answers[index] ?? 2 })),
      recommended_streams: results.map(r => ({ stream: r.stream, percentage: r.percentage, description: r.description })),
      user_id: userId,
    };

    await supabase.from("user_quiz_results").insert(payload).select().single().catch(() => null);
  };

  // Persist results once when we switch to results view
  useEffect(() => {
    if (showResults) {
      const results = calculateResults();
      void saveResults(results);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showResults]);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResults) {
    const results = calculateResults();
    const topResult = results[0];

    return (
      <Layout>
        <div className="container py-12">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-8">
              <div className="inline-flex p-4 rounded-full bg-success/10 mb-4">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
              <h1 className="text-3xl font-bold mb-4">Your Aptitude Results</h1>
              <p className="text-lg text-muted-foreground">
                Based on your responses, here are your recommended career streams
              </p>
            </div>

            <Card className="mb-8 bg-gradient-card border-0 shadow-elegant">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">
                  Recommended Stream: <span className={topResult.color}>{topResult.stream}</span>
                </CardTitle>
                <CardDescription className="text-lg">
                  {topResult.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2 text-primary">
                    {topResult.percentage}%
                  </div>
                  <p className="text-muted-foreground">Match Percentage</p>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 mb-8">
              {results.map((result, index) => (
                <Card key={result.stream} className={`${index === 0 ? 'ring-2 ring-primary' : ''}`}>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">{result.stream}</CardTitle>
                      <span className={`text-2xl font-bold ${result.color}`}>
                        {result.percentage}%
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Progress value={result.percentage} className="mb-2" />
                    <p className="text-sm text-muted-foreground">{result.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button onClick={resetQuiz} variant="outline" className="mr-4">
                <RotateCcw className="mr-2 h-4 w-4" />
                Retake Quiz
              </Button>
              <Button asChild>
                <a href="/career-tree">Explore Career Paths</a>
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-12">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold">Aptitude Assessment</h1>
              <div className="flex items-center space-x-2">
                <Brain className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  {currentQuestion + 1} of {questions.length}
                </span>
              </div>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          <Card className="bg-gradient-card border-0 shadow-elegant">
            <CardHeader>
              <CardTitle className="text-xl">
                Question {currentQuestion + 1}
              </CardTitle>
              <CardDescription className="text-lg">
                {questions[currentQuestion].question}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start text-left h-auto p-4 hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => handleAnswer(index)}
                >
                  {option}
                </Button>
              ))}
            </CardContent>
          </Card>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Choose the option that best describes you</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Quiz;