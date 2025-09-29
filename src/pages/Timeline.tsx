import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { 
  Calendar, 
  Clock, 
  Bell, 
  Plus, 
  Filter, 
  Download, 
  AlertCircle,
  GraduationCap,
  Award,
  BookOpen,
  Users,
  MapPin,
  IndianRupee
} from "lucide-react";

interface TimelineEvent {
  id: string;
  title: string;
  type: 'exam' | 'admission' | 'scholarship' | 'counseling' | 'personal' | 'jk-specific';
  date: Date;
  priority: 'high' | 'medium' | 'low';
  description: string;
  organization?: string;
  exam?: string;
  scholarship?: string;
  college?: string;
  isPersonal: boolean;
  reminderDays: number;
  location?: string;
  fees?: string;
  eligibility?: string;
  stream: 'science' | 'commerce' | 'arts' | 'vocational' | 'all';
  subjects: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  frequency: 'annual' | 'bi-annual' | 'monthly';
}

const Timeline = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [selectedStream, setSelectedStream] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [personalDeadline, setPersonalDeadline] = useState({
    title: '',
    date: '',
    type: 'personal',
    priority: 'medium'
  });

  // Comprehensive dummy data for Indian government exams and J&K specific events
  const timelineEvents: TimelineEvent[] = [
    // Major National Exams
    {
      id: '1',
      title: 'UPSC Civil Services Preliminary Exam 2026',
      type: 'exam',
      date: new Date('2026-05-26'),
      priority: 'high',
      description: 'Preliminary examination for Civil Services (IAS, IPS, IFS, etc.)',
      organization: 'Union Public Service Commission',
      exam: 'UPSC CSE',
      reminderDays: 30,
      location: 'All India',
      fees: '₹100',
      eligibility: 'Graduation in any discipline',
      stream: 'arts',
      subjects: ['civil-services', 'administration', 'governance'],
      difficulty: 'hard',
      frequency: 'annual'
    },
    {
      id: '2',
      title: 'SSC CGL 2025-26 Registration',
      type: 'exam',
      date: new Date('2025-12-15'),
      priority: 'high',
      description: 'Combined Graduate Level examination for various government posts',
      organization: 'Staff Selection Commission',
      exam: 'SSC CGL',
      reminderDays: 14,
      location: 'All India',
      fees: '₹100',
      eligibility: 'Graduation in any discipline',
      stream: 'all',
      subjects: ['general-knowledge', 'quantitative-aptitude', 'english', 'reasoning'],
      difficulty: 'medium',
      frequency: 'annual'
    },
    {
      id: '3',
      title: 'IBPS PO 2025-26 Main Exam',
      type: 'exam',
      date: new Date('2026-01-12'),
      priority: 'high',
      description: 'Probationary Officer examination for public sector banks',
      organization: 'Institute of Banking Personnel Selection',
      exam: 'IBPS PO',
      reminderDays: 21,
      location: 'All India',
      fees: '₹850',
      eligibility: 'Graduation in any discipline',
      stream: 'commerce',
      subjects: ['banking', 'finance', 'management', 'general-awareness'],
      difficulty: 'medium',
      frequency: 'annual'
    },
    {
      id: '4',
      title: 'Railway Recruitment Board (RRB) NTPC 2025',
      type: 'exam',
      date: new Date('2026-02-15'),
      priority: 'high',
      description: 'Non-Technical Popular Categories examination for railway jobs',
      organization: 'Railway Recruitment Board',
      exam: 'RRB NTPC',
      reminderDays: 30,
      location: 'All India',
      fees: '₹500',
      eligibility: 'Graduation in any discipline',
      stream: 'all',
      subjects: ['general-knowledge', 'mathematics', 'english', 'reasoning'],
      difficulty: 'medium',
      frequency: 'annual'
    },
    {
      id: '5',
      title: 'Defense Services (CDS) 2026',
      type: 'exam',
      date: new Date('2026-04-14'),
      priority: 'high',
      description: 'Combined Defense Services examination for Army, Navy, Air Force',
      organization: 'Union Public Service Commission',
      exam: 'CDS',
      reminderDays: 45,
      location: 'All India',
      fees: '₹200',
      eligibility: 'Graduation (for IMA/INA/AFA)',
      stream: 'all',
      subjects: ['general-knowledge', 'mathematics', 'english', 'elementary-mathematics'],
      difficulty: 'hard',
      frequency: 'annual'
    },

    // Jammu & Kashmir Specific Events
    {
      id: '6',
      title: 'J&K Public Service Commission (JKPSC) KAS 2025',
      type: 'jk-specific',
      date: new Date('2026-03-10'),
      priority: 'high',
      description: 'Kashmir Administrative Service examination for J&K state services',
      organization: 'J&K Public Service Commission',
      exam: 'JKPSC KAS',
      reminderDays: 30,
      location: 'Jammu & Kashmir',
      fees: '₹1000',
      eligibility: 'Graduation in any discipline, J&K domicile',
      stream: 'arts',
      subjects: ['civil-services', 'administration', 'governance', 'j&k-specific'],
      difficulty: 'hard',
      frequency: 'annual'
    },
    {
      id: '7',
      title: 'J&K Police Sub-Inspector Recruitment 2025',
      type: 'jk-specific',
      date: new Date('2026-01-20'),
      priority: 'high',
      description: 'Recruitment for Sub-Inspector posts in J&K Police',
      organization: 'J&K Police',
      exam: 'JKP SI',
      reminderDays: 21,
      location: 'Jammu & Kashmir',
      fees: '₹500',
      eligibility: 'Graduation, J&K domicile, Age 18-28 years',
      stream: 'all',
      subjects: ['general-knowledge', 'reasoning', 'english', 'j&k-specific'],
      difficulty: 'medium',
      frequency: 'annual'
    },
    {
      id: '8',
      title: 'J&K Bank PO Recruitment 2025',
      type: 'jk-specific',
      date: new Date('2026-02-28'),
      priority: 'high',
      description: 'Probationary Officer recruitment for J&K Bank',
      organization: 'J&K Bank',
      exam: 'J&K Bank PO',
      reminderDays: 30,
      location: 'Jammu & Kashmir',
      fees: '₹1000',
      eligibility: 'Graduation, J&K domicile',
      stream: 'commerce',
      subjects: ['banking', 'finance', 'management', 'j&k-specific'],
      difficulty: 'medium',
      frequency: 'annual'
    },
    {
      id: '9',
      title: 'J&K State Board Class 12th Results 2025',
      type: 'jk-specific',
      date: new Date('2025-11-15'),
      priority: 'medium',
      description: 'Declaration of Class 12th results by J&K State Board',
      organization: 'J&K State Board of School Education',
      reminderDays: 7,
      location: 'Jammu & Kashmir',
      stream: 'all',
      subjects: ['results', 'j&k-specific'],
      difficulty: 'easy',
      frequency: 'annual'
    },
    {
      id: '10',
      title: 'J&K Scholarship Application Deadline',
      type: 'scholarship',
      date: new Date('2025-12-31'),
      priority: 'high',
      description: 'Last date for J&K state scholarship applications',
      organization: 'J&K Higher Education Department',
      scholarship: 'J&K State Merit Scholarship',
      reminderDays: 14,
      location: 'Jammu & Kashmir',
      eligibility: 'J&K domicile, Merit-based',
      stream: 'all',
      subjects: ['scholarship', 'j&k-specific'],
      difficulty: 'easy',
      frequency: 'annual'
    },

    // Science Stream Exams
    {
      id: '11',
      title: 'JEE Main 2026 Registration',
      type: 'exam',
      date: new Date('2025-11-30'),
      priority: 'high',
      description: 'Joint Entrance Examination for engineering colleges',
      organization: 'National Testing Agency',
      exam: 'JEE Main',
      reminderDays: 14,
      location: 'All India',
      fees: '₹1,000',
      eligibility: 'Class 12th with Physics, Chemistry, Mathematics',
      stream: 'science',
      subjects: ['engineering', 'mathematics', 'physics', 'chemistry'],
      difficulty: 'hard',
      frequency: 'bi-annual'
    },
    {
      id: '12',
      title: 'NEET 2026 Registration',
      type: 'exam',
      date: new Date('2025-12-20'),
      priority: 'high',
      description: 'National Eligibility cum Entrance Test for medical courses',
      organization: 'National Testing Agency',
      exam: 'NEET',
      reminderDays: 14,
      location: 'All India',
      fees: '₹1,700',
      eligibility: 'Class 12th with Physics, Chemistry, Biology',
      stream: 'science',
      subjects: ['medical', 'biology', 'physics', 'chemistry'],
      difficulty: 'hard',
      frequency: 'annual'
    },
    {
      id: '13',
      title: 'GATE 2026 Registration',
      type: 'exam',
      date: new Date('2025-10-15'),
      priority: 'high',
      description: 'Graduate Aptitude Test in Engineering for postgraduate studies',
      organization: 'IIT Delhi',
      exam: 'GATE',
      reminderDays: 14,
      location: 'All India',
      fees: '₹1,700',
      eligibility: 'Graduation in Engineering/Technology',
      stream: 'science',
      subjects: ['engineering', 'technology', 'postgraduate'],
      difficulty: 'hard',
      frequency: 'annual'
    },

    // University Admissions
    {
      id: '14',
      title: 'University of Kashmir Admission 2025-26',
      type: 'admission',
      date: new Date('2025-12-20'),
      priority: 'high',
      description: 'Last date for UG/PG admissions at University of Kashmir',
      organization: 'University of Kashmir',
      college: 'University of Kashmir',
      reminderDays: 14,
      location: 'Srinagar, J&K',
      fees: '₹5,000-15,000/year',
      stream: 'all',
      subjects: ['admission', 'j&k-specific'],
      difficulty: 'easy',
      frequency: 'annual'
    },
    {
      id: '15',
      title: 'Central University of Jammu Admission',
      type: 'admission',
      date: new Date('2025-12-25'),
      priority: 'high',
      description: 'Admission deadline for various courses at Central University of Jammu',
      organization: 'Central University of Jammu',
      college: 'Central University of Jammu',
      reminderDays: 14,
      location: 'Jammu, J&K',
      fees: '₹8,000-20,000/year',
      stream: 'all',
      subjects: ['admission', 'j&k-specific'],
      difficulty: 'easy',
      frequency: 'annual'
    },
    {
      id: '16',
      title: 'J&K Board of Professional Entrance Examination (JKBOPEE)',
      type: 'exam',
      date: new Date('2026-04-15'),
      priority: 'high',
      description: 'Entrance exam for medical, engineering, and other professional courses in J&K',
      organization: 'J&K Board of Professional Entrance Examination',
      exam: 'JKBOPEE',
      reminderDays: 30,
      location: 'Jammu & Kashmir',
      fees: '₹1,200',
      eligibility: 'Class 12th pass, J&K domicile',
      stream: 'science',
      subjects: ['engineering', 'medical', 'j&k-specific'],
      difficulty: 'medium',
      frequency: 'annual'
    },

    // Scholarships
    {
      id: '17',
      title: 'Prime Minister Special Scholarship Scheme (J&K)',
      type: 'scholarship',
      date: new Date('2025-11-30'),
      priority: 'high',
      description: 'Special scholarship for J&K students studying outside the state',
      organization: 'Ministry of Human Resource Development',
      scholarship: 'PM Special Scholarship for J&K',
      reminderDays: 14,
      location: 'All India (for J&K students)',
      eligibility: 'J&K domicile, Studying outside J&K',
      stream: 'all',
      subjects: ['scholarship', 'j&k-specific'],
      difficulty: 'easy',
      frequency: 'annual'
    },
    {
      id: '18',
      title: 'J&K State Merit Scholarship',
      type: 'scholarship',
      date: new Date('2025-12-15'),
      priority: 'high',
      description: 'Merit-based scholarship for J&K students',
      organization: 'J&K Higher Education Department',
      scholarship: 'J&K State Merit Scholarship',
      reminderDays: 14,
      location: 'Jammu & Kashmir',
      eligibility: 'J&K domicile, 60%+ marks',
      stream: 'all',
      subjects: ['scholarship', 'j&k-specific'],
      difficulty: 'easy',
      frequency: 'annual'
    },

    // Counseling and Interviews
    {
      id: '19',
      title: 'JKPSC KAS Interview Schedule',
      type: 'counseling',
      date: new Date('2026-05-20'),
      priority: 'high',
      description: 'Interview schedule for KAS qualified candidates',
      organization: 'J&K Public Service Commission',
      reminderDays: 7,
      location: 'Jammu & Kashmir',
      stream: 'arts',
      subjects: ['civil-services', 'interview', 'j&k-specific'],
      difficulty: 'hard',
      frequency: 'annual'
    },
    {
      id: '20',
      title: 'J&K Bank PO Interview',
      type: 'counseling',
      date: new Date('2026-03-15'),
      priority: 'high',
      description: 'Interview for J&K Bank PO qualified candidates',
      organization: 'J&K Bank',
      reminderDays: 7,
      location: 'Jammu & Kashmir',
      stream: 'commerce',
      subjects: ['banking', 'interview', 'j&k-specific'],
      difficulty: 'medium',
      frequency: 'annual'
    },

    // Personal Development
    {
      id: '21',
      title: 'J&K Youth Development Program',
      type: 'personal',
      date: new Date('2026-01-10'),
      priority: 'medium',
      description: 'Skill development program for J&K youth',
      organization: 'J&K Skill Development Mission',
      reminderDays: 14,
      location: 'Jammu & Kashmir',
      eligibility: 'Age 18-35 years, J&K domicile',
      stream: 'vocational',
      subjects: ['skill-development', 'j&k-specific'],
      difficulty: 'easy',
      frequency: 'annual'
    }
  ];

  const filteredEvents = timelineEvents.filter(event => {
    const typeMatch = selectedType === 'all' || event.type === selectedType;
    const monthMatch = selectedMonth === 'all' || 
      event.date.toLocaleDateString('en-US', { month: 'long' }).toLowerCase() === selectedMonth.toLowerCase();
    const streamMatch = selectedStream === 'all' || event.stream === selectedStream || event.stream === 'all';
    const subjectMatch = selectedSubject === 'all' || event.subjects.includes(selectedSubject);
    const searchMatch = searchQuery === '' || 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organization?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.subjects.some(subject => subject.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return typeMatch && monthMatch && streamMatch && subjectMatch && searchMatch;
  });

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'exam': return BookOpen;
      case 'admission': return GraduationCap;
      case 'scholarship': return Award;
      case 'counseling': return Users;
      case 'jk-specific': return MapPin;
      default: return Calendar;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'exam': return 'bg-primary text-primary-foreground';
      case 'admission': return 'bg-accent text-accent-foreground';
      case 'scholarship': return 'bg-success text-success-foreground';
      case 'counseling': return 'bg-warning text-warning-foreground';
      case 'jk-specific': return 'bg-destructive text-destructive-foreground';
      case 'personal': return 'bg-secondary text-secondary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getDaysRemaining = (date: Date) => {
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Function to get recommended exams based on quiz results
  const getRecommendedExams = (recommendedStream: string) => {
    return timelineEvents.filter(event => 
      event.stream === recommendedStream || event.stream === 'all'
    ).slice(0, 5);
  };

  // Check if user came from quiz results (this would be passed as props in real implementation)
  const recommendedStream = new URLSearchParams(window.location.search).get('stream');
  const recommendedExams = recommendedStream ? getRecommendedExams(recommendedStream) : [];

  const upcomingEvents = timelineEvents
    .filter(event => getDaysRemaining(event.date) >= 0)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  return (
    <Layout>
      <div className="container py-12">
        <div className="mx-auto max-w-6xl">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
              <Calendar className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Academic Timeline & Deadlines</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Stay updated with all important government exams, admission deadlines, 
              and scholarship opportunities. Never miss a crucial date in your academic journey.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary mb-1">
                  {timelineEvents.filter(e => e.type === 'exam').length}
                </div>
                <div className="text-sm text-muted-foreground">Exams</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-accent mb-1">
                  {timelineEvents.filter(e => e.stream === 'science').length}
                </div>
                <div className="text-sm text-muted-foreground">Science</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-success mb-1">
                  {timelineEvents.filter(e => e.stream === 'commerce').length}
                </div>
                <div className="text-sm text-muted-foreground">Commerce</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-warning mb-1">
                  {timelineEvents.filter(e => e.stream === 'arts').length}
                </div>
                <div className="text-sm text-muted-foreground">Arts</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-destructive mb-1">
                  {timelineEvents.filter(e => e.type === 'jk-specific').length}
                </div>
                <div className="text-sm text-muted-foreground">J&K Specific</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-secondary mb-1">
                  {timelineEvents.filter(e => e.stream === 'vocational').length}
                </div>
                <div className="text-sm text-muted-foreground">Vocational</div>
              </CardContent>
            </Card>
          </div>

          {/* Recommended Exams (if coming from quiz) */}
          {recommendedStream && recommendedExams.length > 0 && (
            <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-0 shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  Recommended for {recommendedStream.charAt(0).toUpperCase() + recommendedStream.slice(1)} Stream
                </CardTitle>
                <CardDescription>
                  Based on your aptitude quiz results, here are the most relevant exams for you
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recommendedExams.map((event) => {
                    const daysLeft = getDaysRemaining(event.date);
                    const Icon = getEventIcon(event.type);
                    return (
                      <div key={event.id} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${getTypeColor(event.type)}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="font-medium">{event.title}</div>
                            <div className="text-sm text-muted-foreground">
                              {event.date.toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric', 
                                year: 'numeric' 
                              })}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getPriorityColor(event.priority)}>
                            {event.priority}
                          </Badge>
                          <Badge variant="outline">
                            {daysLeft > 0 ? `${daysLeft} days left` : 'Today'}
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 pt-4 border-t">
                  <Button asChild variant="outline" className="w-full">
                    <a href="#timeline-filters">View All {recommendedStream} Exams</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Upcoming Deadlines Widget */}
          <Card className="mb-8 bg-gradient-card border-0 shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-warning" />
                Upcoming Critical Deadlines
              </CardTitle>
              <CardDescription>
                Don't miss these important dates coming up soon
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingEvents.map((event) => {
                  const daysLeft = getDaysRemaining(event.date);
                  const Icon = getEventIcon(event.type);
                  return (
                    <div key={event.id} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${getTypeColor(event.type)}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-medium">{event.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {event.date.toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(event.priority)}>
                          {event.priority}
                        </Badge>
                        <Badge variant="outline">
                          {daysLeft > 0 ? `${daysLeft} days left` : 'Today'}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Main Timeline Content */}
          <Tabs defaultValue="timeline" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="timeline">Timeline View</TabsTrigger>
              <TabsTrigger value="add-deadline">Add Personal Deadline</TabsTrigger>
            </TabsList>

            <TabsContent value="timeline" className="space-y-6">
              {/* Filters */}
              <Card id="timeline-filters">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Search Bar */}
                    <div>
                      <Label htmlFor="search">Search Exams</Label>
                      <Input
                        id="search"
                        placeholder="Search by exam name, subject, or organization..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    {/* Filter Row 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="type-filter">Filter by Type</Label>
                        <Select value={selectedType} onValueChange={setSelectedType}>
                          <SelectTrigger>
                            <SelectValue placeholder="All Types" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                            <SelectItem value="exam">Government Exams</SelectItem>
                            <SelectItem value="admission">Admissions</SelectItem>
                            <SelectItem value="scholarship">Scholarships</SelectItem>
                            <SelectItem value="counseling">Counseling</SelectItem>
                            <SelectItem value="jk-specific">J&K Specific</SelectItem>
                            <SelectItem value="personal">Personal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="stream-filter">Filter by Stream</Label>
                        <Select value={selectedStream} onValueChange={setSelectedStream}>
                          <SelectTrigger>
                            <SelectValue placeholder="All Streams" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Streams</SelectItem>
                            <SelectItem value="science">Science Stream</SelectItem>
                            <SelectItem value="commerce">Commerce Stream</SelectItem>
                            <SelectItem value="arts">Arts Stream</SelectItem>
                            <SelectItem value="vocational">Vocational Stream</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="subject-filter">Filter by Subject</Label>
                        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                          <SelectTrigger>
                            <SelectValue placeholder="All Subjects" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Subjects</SelectItem>
                            <SelectItem value="engineering">Engineering</SelectItem>
                            <SelectItem value="medical">Medical</SelectItem>
                            <SelectItem value="banking">Banking</SelectItem>
                            <SelectItem value="civil-services">Civil Services</SelectItem>
                            <SelectItem value="management">Management</SelectItem>
                            <SelectItem value="j&k-specific">J&K Specific</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Filter Row 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="month-filter">Filter by Month</Label>
                        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                          <SelectTrigger>
                            <SelectValue placeholder="All Months" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Months</SelectItem>
                            <SelectItem value="october">October 2025</SelectItem>
                            <SelectItem value="november">November 2025</SelectItem>
                            <SelectItem value="december">December 2025</SelectItem>
                            <SelectItem value="january">January 2026</SelectItem>
                            <SelectItem value="february">February 2026</SelectItem>
                            <SelectItem value="march">March 2026</SelectItem>
                            <SelectItem value="april">April 2026</SelectItem>
                            <SelectItem value="may">May 2026</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-end">
                        <Button variant="outline" className="w-full">
                          <Download className="h-4 w-4 mr-2" />
                          Export Calendar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Timeline Events */}
              <div className="space-y-4">
                {filteredEvents.length === 0 ? (
                  <Card className="text-center py-12">
                    <CardContent>
                      <div className="mb-4">
                        <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">No Events Found</h3>
                        <p className="text-muted-foreground mb-4">
                          No events match your current filters. Try adjusting your search criteria.
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center mb-4">
                          {selectedType !== 'all' && (
                            <Badge variant="outline" className="text-xs">
                              Type: {selectedType}
                            </Badge>
                          )}
                          {selectedStream !== 'all' && (
                            <Badge variant="outline" className="text-xs">
                              Stream: {selectedStream}
                            </Badge>
                          )}
                          {selectedSubject !== 'all' && (
                            <Badge variant="outline" className="text-xs">
                              Subject: {selectedSubject}
                            </Badge>
                          )}
                          {searchQuery && (
                            <Badge variant="outline" className="text-xs">
                              Search: "{searchQuery}"
                            </Badge>
                          )}
                        </div>
                        <Button 
                          variant="outline" 
                          onClick={() => {
                            setSelectedType('all');
                            setSelectedStream('all');
                            setSelectedSubject('all');
                            setSearchQuery('');
                            setSelectedMonth('all');
                          }}
                        >
                          Clear All Filters
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <>
                    <div className="text-sm text-muted-foreground mb-4">
                      Showing {filteredEvents.length} of {timelineEvents.length} events
                    </div>
                    {filteredEvents.map((event) => {
                  const daysLeft = getDaysRemaining(event.date);
                  const Icon = getEventIcon(event.type);
                  return (
                    <Card key={event.id} className="hover:shadow-elegant transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-lg ${getTypeColor(event.type)}`}>
                              <Icon className="h-6 w-6" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="text-lg font-semibold">{event.title}</h3>
                                <Badge className={getPriorityColor(event.priority)}>
                                  {event.priority}
                                </Badge>
                                {event.type === 'jk-specific' && (
                                  <Badge variant="outline" className="text-destructive border-destructive">
                                    J&K Specific
                                  </Badge>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-1 mb-2">
                                <Badge variant="outline" className="text-xs">
                                  {event.stream === 'all' ? 'All Streams' : event.stream.charAt(0).toUpperCase() + event.stream.slice(1)}
                                </Badge>
                                {event.subjects.slice(0, 2).map((subject, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {subject.replace('-', ' ').replace('&', '&')}
                                  </Badge>
                                ))}
                                {event.subjects.length > 2 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{event.subjects.length - 2} more
                                  </Badge>
                                )}
                              </div>
                              <p className="text-muted-foreground mb-2">{event.description}</p>
                              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  {event.date.toLocaleDateString('en-US', { 
                                    weekday: 'long',
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric' 
                                  })}
                                </div>
                                {event.organization && (
                                  <div className="flex items-center gap-1">
                                    <Users className="h-4 w-4" />
                                    {event.organization}
                                  </div>
                                )}
                                {event.location && (
                                  <div className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4" />
                                    {event.location}
                                  </div>
                                )}
                                {event.fees && (
                                  <div className="flex items-center gap-1">
                                    <IndianRupee className="h-4 w-4" />
                                    {event.fees}
                                  </div>
                                )}
                              </div>
                              {event.eligibility && (
                                <div className="mt-2">
                                  <p className="text-sm font-medium text-muted-foreground">Eligibility:</p>
                                  <p className="text-sm text-muted-foreground">{event.eligibility}</p>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <div className="text-right">
                              <div className={`text-2xl font-bold ${
                                daysLeft < 0 ? 'text-destructive' : 
                                daysLeft <= 7 ? 'text-warning' : 'text-success'
                              }`}>
                                {daysLeft < 0 ? 'Expired' : daysLeft === 0 ? 'Today' : `${daysLeft} days`}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {daysLeft < 0 ? 'Deadline passed' : daysLeft === 0 ? 'Due today' : 'remaining'}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Bell className="h-4 w-4 mr-1" />
                                Remind
                              </Button>
                              <Button size="sm">
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                  </>
                )}
              </div>
            </TabsContent>

            <TabsContent value="add-deadline" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Add Personal Deadline</CardTitle>
                  <CardDescription>
                    Track your personal academic milestones and deadlines
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Deadline Title</Label>
                      <Input
                        id="title"
                        placeholder="e.g., Complete project submission"
                        value={personalDeadline.title}
                        onChange={(e) => setPersonalDeadline({...personalDeadline, title: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date">Deadline Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={personalDeadline.date}
                        onChange={(e) => setPersonalDeadline({...personalDeadline, date: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority Level</Label>
                    <Select value={personalDeadline.priority} onValueChange={(value) => setPersonalDeadline({...personalDeadline, priority: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High Priority</SelectItem>
                        <SelectItem value="medium">Medium Priority</SelectItem>
                        <SelectItem value="low">Low Priority</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Personal Deadline
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default Timeline;
