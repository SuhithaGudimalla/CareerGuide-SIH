import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { Award, Calendar, IndianRupee, Users, MapPin, GraduationCap } from "lucide-react";

interface Scholarship {
  id: string;
  name: string;
  provider: string;
  amount: string;
  eligibility: string[];
  deadline: string;
  category: string;
  stream: string[];
  incomeLimit?: string;
  description: string;
  applicationLink: string;
}

const ScholarshipFinder = () => {
  const [filters, setFilters] = useState({
    gender: '',
    caste: '',
    income: '',
    state: '',
    stream: ''
  });
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [showResults, setShowResults] = useState(false);

  const scholarshipData: Scholarship[] = [
    {
      id: '1',
      name: 'Pre-Matric Scholarship for SC Students',
      provider: 'Ministry of Social Justice',
      amount: '₹8,000 - ₹12,000/year',
      eligibility: ['SC', 'Income < ₹2.5L'],
      deadline: '31st October 2024',
      category: 'Government',
      stream: ['Science', 'Commerce', 'Arts'],
      incomeLimit: '₹2.5L',
      description: 'Financial assistance for SC students studying in classes 9th and 10th',
      applicationLink: 'https://scholarships.gov.in'
    },
    {
      id: '2',
      name: 'Post-Matric Scholarship for ST Students',
      provider: 'Ministry of Tribal Affairs',
      amount: '₹15,000 - ₹35,000/year',
      eligibility: ['ST', 'Income < ₹2.5L'],
      deadline: '15th November 2024',
      category: 'Government',
      stream: ['Science', 'Commerce', 'Arts', 'Vocational'],
      incomeLimit: '₹2.5L',
      description: 'Scholarship for ST students pursuing higher secondary and graduation',
      applicationLink: 'https://scholarships.gov.in'
    },
    {
      id: '3',
      name: 'Merit-cum-Means Scholarship',
      provider: 'UGC',
      amount: '₹12,000/year',
      eligibility: ['General', 'OBC', 'Income < ₹6L', 'Merit 60%+'],
      deadline: '31st December 2024',
      category: 'Merit-based',
      stream: ['Science', 'Commerce', 'Arts'],
      incomeLimit: '₹6L',
      description: 'Merit-based scholarship for students from economically weaker sections',
      applicationLink: 'https://ugc.ac.in'
    },
    {
      id: '4',
      name: 'Pragati Scholarship for Girls',
      provider: 'AICTE',
      amount: '₹30,000/year',
      eligibility: ['Female', 'Income < ₹8L', 'Technical Education'],
      deadline: '30th September 2024',
      category: 'Gender-based',
      stream: ['Science', 'Vocational'],
      incomeLimit: '₹8L',
      description: 'Scholarship to promote technical education among girls',
      applicationLink: 'https://aicte-india.org'
    },
    {
      id: '5',
      name: 'National Means-cum-Merit Scholarship',
      provider: 'Department of School Education',
      amount: '₹12,000/year',
      eligibility: ['All Categories', 'Income < ₹3.5L', 'Merit 55%+'],
      deadline: '31st October 2024',
      category: 'Merit-based',
      stream: ['Science', 'Commerce', 'Arts'],
      incomeLimit: '₹3.5L',
      description: 'Merit-cum-means scholarship for students from class 9th to 12th',
      applicationLink: 'https://scholarships.gov.in'
    },
    {
      id: '6',
      name: 'Inspire Fellowship',
      provider: 'DST',
      amount: '₹80,000/year',
      eligibility: ['All Categories', 'Science Stream', 'Merit 85%+'],
      deadline: '15th January 2025',
      category: 'Merit-based',
      stream: ['Science'],
      description: 'Fellowship for top-performing science students pursuing research',
      applicationLink: 'https://inspire-dst.gov.in'
    },
    {
      id: '7',
      name: 'Prime Minister Special Scholarship',
      provider: 'J&K Government',
      amount: '₹50,000/year',
      eligibility: ['J&K Resident', 'All Categories'],
      deadline: '30th November 2024',
      category: 'Regional',
      stream: ['Science', 'Commerce', 'Arts'],
      description: 'Special scholarship for students from Jammu & Kashmir',
      applicationLink: 'https://jkpss.gov.in'
    },
    {
      id: '8',
      name: 'Sitaram Jindal Foundation Scholarship',
      provider: 'Sitaram Jindal Foundation',
      amount: '₹25,000/year',
      eligibility: ['All Categories', 'Income < ₹5L', 'Merit 75%+'],
      deadline: '31st August 2024',
      category: 'Private',
      stream: ['Science', 'Commerce', 'Arts'],
      incomeLimit: '₹5L',
      description: 'Merit-based scholarship by private foundation',
      applicationLink: 'https://sitaramjindalfoundation.org'
    }
  ];

  const handleSearch = () => {
    let filtered = scholarshipData;

    // Filter by caste category
    if (filters.caste && filters.caste !== 'All') {
      filtered = filtered.filter(scholarship => 
        scholarship.eligibility.some(criteria => 
          criteria.toLowerCase().includes(filters.caste.toLowerCase()) ||
          criteria === 'All Categories'
        )
      );
    }

    // Filter by gender
    if (filters.gender === 'Female') {
      filtered = filtered.filter(scholarship => 
        scholarship.eligibility.includes('Female') ||
        scholarship.eligibility.includes('All Categories')
      );
    }

    // Filter by income
    if (filters.income) {
      const incomeValue = parseFloat(filters.income);
      filtered = filtered.filter(scholarship => {
        if (!scholarship.incomeLimit) return true;
        const limitValue = parseFloat(scholarship.incomeLimit.replace('₹', '').replace('L', ''));
        return incomeValue <= limitValue;
      });
    }

    // Filter by stream
    if (filters.stream && filters.stream !== 'All') {
      filtered = filtered.filter(scholarship => 
        scholarship.stream.includes(filters.stream)
      );
    }

    setScholarships(filtered);
    setShowResults(true);
  };

  const resetFilters = () => {
    setFilters({
      gender: '',
      caste: '',
      income: '',
      state: '',
      stream: ''
    });
    setScholarships([]);
    setShowResults(false);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Government': return 'bg-primary text-primary-foreground';
      case 'Merit-based': return 'bg-success text-success-foreground';
      case 'Gender-based': return 'bg-accent text-accent-foreground';
      case 'Regional': return 'bg-warning text-warning-foreground';
      case 'Private': return 'bg-secondary text-secondary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  if (showResults) {
    return (
      <Layout>
        <div className="container py-12">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-8">
              <div className="inline-flex p-4 rounded-full bg-success/10 mb-4">
                <Award className="h-8 w-8 text-success" />
              </div>
              <h1 className="text-3xl font-bold mb-4">Matching Scholarships</h1>
              <p className="text-lg text-muted-foreground">
                Found <span className="font-semibold text-primary">{scholarships.length}</span> scholarships based on your criteria
              </p>
            </div>

            {scholarships.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <h3 className="text-xl font-semibold mb-4">No Scholarships Found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search criteria to find more opportunities.
                  </p>
                  <Button onClick={resetFilters}>Search Again</Button>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
                  {scholarships.map((scholarship) => (
                    <Card key={scholarship.id} className="hover:shadow-elegant transition-all duration-300">
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <Badge className={getCategoryColor(scholarship.category)}>
                            {scholarship.category}
                          </Badge>
                          <div className="flex items-center text-success">
                            <IndianRupee className="h-4 w-4 mr-1" />
                            <span className="font-semibold text-sm">{scholarship.amount}</span>
                          </div>
                        </div>
                        <CardTitle className="text-lg">{scholarship.name}</CardTitle>
                        <CardDescription>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {scholarship.provider}
                          </div>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <p className="text-sm text-muted-foreground">
                            {scholarship.description}
                          </p>
                          
                          <div>
                            <h4 className="text-sm font-medium mb-2">Eligibility:</h4>
                            <div className="flex flex-wrap gap-1">
                              {scholarship.eligibility.map((criteria, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {criteria}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>Deadline: {scholarship.deadline}</span>
                          </div>

                          <Separator />

                          <Button asChild className="w-full">
                            <a href={scholarship.applicationLink} target="_blank" rel="noopener noreferrer">
                              Apply Now
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="text-center">
                  <Button onClick={resetFilters} variant="outline" className="mr-4">
                    Search Again
                  </Button>
                  <Button asChild>
                    <a href="/colleges">Find Colleges</a>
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
            <div className="inline-flex p-4 rounded-full bg-success/10 mb-4">
              <Award className="h-8 w-8 text-success" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Scholarship Finder</h1>
            <p className="text-lg text-muted-foreground">
              Find scholarships that match your profile and background. 
              Fill in your details to discover available opportunities.
            </p>
          </div>

          <Card className="bg-gradient-card border-0 shadow-elegant">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Your Profile</CardTitle>
              <CardDescription className="text-center">
                Provide your details to find matching scholarships
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={filters.gender} onValueChange={(value) => setFilters({...filters, gender: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="caste">Category</Label>
                  <Select value={filters.caste} onValueChange={(value) => setFilters({...filters, caste: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="income">Annual Family Income (in Lakhs)</Label>
                <Input
                  id="income"
                  type="number"
                  placeholder="e.g., 2.5"
                  value={filters.income}
                  onChange={(e) => setFilters({...filters, income: e.target.value})}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="state">State/Region</Label>
                  <Select value={filters.state} onValueChange={(value) => setFilters({...filters, state: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All States</SelectItem>
                      <SelectItem value="UP">Uttar Pradesh</SelectItem>
                      <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                      <SelectItem value="Bihar">Bihar</SelectItem>
                      <SelectItem value="West Bengal">West Bengal</SelectItem>
                      <SelectItem value="MP">Madhya Pradesh</SelectItem>
                      <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                      <SelectItem value="Rajasthan">Rajasthan</SelectItem>
                      <SelectItem value="Karnataka">Karnataka</SelectItem>
                      <SelectItem value="Gujarat">Gujarat</SelectItem>
                      <SelectItem value="J&K">Jammu & Kashmir</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stream">Academic Stream</Label>
                  <Select value={filters.stream} onValueChange={(value) => setFilters({...filters, stream: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select stream" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Streams</SelectItem>
                      <SelectItem value="Science">Science</SelectItem>
                      <SelectItem value="Commerce">Commerce</SelectItem>
                      <SelectItem value="Arts">Arts/Humanities</SelectItem>
                      <SelectItem value="Vocational">Vocational</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleSearch} 
                className="w-full text-lg py-6"
                disabled={!filters.gender || !filters.caste}
              >
                Find Scholarships
                <Award className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <Card className="bg-muted/30 border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-4">
                  <GraduationCap className="h-6 w-6 text-primary mr-2" />
                  <span className="font-semibold">Important Note</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Scholarship availability and criteria may change. Always verify details 
                  on official websites before applying. Start your applications early!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ScholarshipFinder;