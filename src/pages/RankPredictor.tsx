import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { TrendingUp, MapPin, Users, Star } from "lucide-react";

interface College {
  name: string;
  location: string;
  branch: string;
  cutoffRank: number;
  fees: string;
  rating: number;
  type: 'Government' | 'Private';
}

const RankPredictor = () => {
  const [rank, setRank] = useState('');
  const [exam, setExam] = useState('');
  const [category, setCategory] = useState('');
  const [predictions, setPredictions] = useState<College[]>([]);
  const [showResults, setShowResults] = useState(false);

  const collegeData: College[] = [
    {
      name: "IIT Delhi",
      location: "New Delhi",
      branch: "Computer Science",
      cutoffRank: 100,
      fees: "₹2.5L/year",
      rating: 4.8,
      type: "Government"
    },
    {
      name: "IIT Bombay",
      location: "Mumbai",
      branch: "Computer Science", 
      cutoffRank: 50,
      fees: "₹2.5L/year",
      rating: 4.9,
      type: "Government"
    },
    {
      name: "NIT Trichy",
      location: "Trichy",
      branch: "Computer Science",
      cutoffRank: 500,
      fees: "₹1.8L/year",
      rating: 4.5,
      type: "Government"
    },
    {
      name: "NIT Warangal",
      location: "Warangal",
      branch: "Electrical Engineering",
      cutoffRank: 800,
      fees: "₹1.8L/year",
      rating: 4.4,
      type: "Government"
    },
    {
      name: "IIIT Hyderabad",
      location: "Hyderabad",
      branch: "Computer Science",
      cutoffRank: 1200,
      fees: "₹4L/year",
      rating: 4.6,
      type: "Private"
    },
    {
      name: "DTU",
      location: "Delhi",
      branch: "Mechanical Engineering",
      cutoffRank: 1500,
      fees: "₹1.5L/year",
      rating: 4.2,
      type: "Government"
    },
    {
      name: "VIT Vellore",
      location: "Vellore",
      branch: "Computer Science",
      cutoffRank: 2000,
      fees: "₹5L/year",
      rating: 4.1,
      type: "Private"
    },
    {
      name: "SRM University",
      location: "Chennai",
      branch: "Computer Science",
      cutoffRank: 3000,
      fees: "₹4.5L/year",
      rating: 3.9,
      type: "Private"
    },
    {
      name: "Jadavpur University",
      location: "Kolkata",
      branch: "Electrical Engineering",
      cutoffRank: 3500,
      fees: "₹50K/year",
      rating: 4.3,
      type: "Government"
    },
    {
      name: "PEC Chandigarh",
      location: "Chandigarh",
      branch: "Civil Engineering",
      cutoffRank: 4000,
      fees: "₹1.2L/year",
      rating: 4.0,
      type: "Government"
    }
  ];

  const handlePredict = () => {
    if (!rank || !exam || !category) return;

    const userRank = parseInt(rank);
    let adjustedRank = userRank;

    // Adjust rank based on category
    if (category === 'OBC') {
      adjustedRank = userRank * 0.7; // 30% relaxation
    } else if (category === 'SC') {
      adjustedRank = userRank * 0.5; // 50% relaxation
    } else if (category === 'ST') {
      adjustedRank = userRank * 0.4; // 60% relaxation
    }

    // Filter colleges based on adjusted rank
    const eligibleColleges = collegeData.filter(college => 
      adjustedRank <= college.cutoffRank
    ).sort((a, b) => a.cutoffRank - b.cutoffRank);

    // If no exact matches, show some nearby options
    if (eligibleColleges.length === 0) {
      const nearbyColleges = collegeData.filter(college => 
        adjustedRank <= college.cutoffRank * 1.2
      ).sort((a, b) => a.cutoffRank - b.cutoffRank).slice(0, 5);
      setPredictions(nearbyColleges);
    } else {
      setPredictions(eligibleColleges.slice(0, 8));
    }

    setShowResults(true);
  };

  const resetForm = () => {
    setRank('');
    setExam('');
    setCategory('');
    setPredictions([]);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <Layout>
        <div className="container py-12">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-8">
              <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold mb-4">Your College Predictions</h1>
              <p className="text-lg text-muted-foreground">
                Based on your rank: <span className="font-semibold text-primary">{rank}</span> in {exam}
              </p>
            </div>

            {predictions.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <h3 className="text-xl font-semibold mb-4">No Direct Matches Found</h3>
                  <p className="text-muted-foreground mb-6">
                    Your rank is quite competitive! Consider improving your rank or exploring more options.
                  </p>
                  <Button onClick={resetForm}>Try Different Parameters</Button>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
                  {predictions.map((college, index) => (
                    <Card key={index} className="hover:shadow-elegant transition-all duration-300">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">{college.name}</CardTitle>
                            <CardDescription className="flex items-center mt-1">
                              <MapPin className="h-4 w-4 mr-1" />
                              {college.location}
                            </CardDescription>
                          </div>
                          <Badge variant={college.type === 'Government' ? 'default' : 'secondary'}>
                            {college.type}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm font-medium">Branch</p>
                            <p className="text-sm text-muted-foreground">{college.branch}</p>
                          </div>
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-sm font-medium">Cutoff Rank</p>
                              <p className="text-lg font-bold text-primary">{college.cutoffRank.toLocaleString()}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">Annual Fees</p>
                              <p className="text-sm text-success font-semibold">{college.fees}</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-500 mr-1" />
                              <span className="text-sm font-medium">{college.rating}/5</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {parseInt(rank) <= college.cutoffRank ? 'Good Chance' : 'Reach'}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="text-center">
                  <Button onClick={resetForm} variant="outline" className="mr-4">
                    Try Different Rank
                  </Button>
                  <Button asChild>
                    <a href="/colleges">Explore All Colleges</a>
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-12">
        <div className="mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">College Rank Predictor</h1>
            <p className="text-lg text-muted-foreground">
              Enter your examination rank to predict which colleges and branches you can get admission to
            </p>
          </div>

          <Card className="bg-gradient-card border-0 shadow-elegant">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Enter Your Details</CardTitle>
              <CardDescription className="text-center">
                We'll show you colleges where you have a good chance of admission
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="exam">Select Examination</Label>
                <Select value={exam} onValueChange={setExam}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose your examination" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jee-main">JEE Main</SelectItem>
                    <SelectItem value="jee-advanced">JEE Advanced</SelectItem>
                    <SelectItem value="bitsat">BITSAT</SelectItem>
                    <SelectItem value="viteee">VITEEE</SelectItem>
                    <SelectItem value="comedk">COMEDK</SelectItem>
                    <SelectItem value="mht-cet">MHT CET</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="rank">Your Rank</Label>
                <Input
                  id="rank"
                  type="number"
                  placeholder="Enter your rank (e.g., 1500)"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="General">General</SelectItem>
                    <SelectItem value="OBC">OBC-NCL</SelectItem>
                    <SelectItem value="SC">SC</SelectItem>
                    <SelectItem value="ST">ST</SelectItem>
                    <SelectItem value="EWS">EWS</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={handlePredict} 
                className="w-full text-lg py-6"
                disabled={!rank || !exam || !category}
              >
                Predict My Chances
                <TrendingUp className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <Card className="bg-muted/30 border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary mr-2" />
                  <span className="font-semibold">Pro Tip</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Rankings are based on previous year cutoffs and may vary. 
                  Always check official websites for the most accurate information.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RankPredictor;