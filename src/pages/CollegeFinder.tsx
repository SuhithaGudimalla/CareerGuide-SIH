import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useMemo, useState } from "react";
import { MapPin, Star, Users, IndianRupee, Wifi, Home, FlaskConical, Filter } from "lucide-react";
import MapColleges from "@/components/MapColleges";

interface College {
  id: string;
  name: string;
  location: string;
  distance: string;
  type: 'Government' | 'Private' | 'Deemed';
  courses: string[];
  fees: string;
  rating: number;
  established: number;
  studentStrength: string;
  facilities: {
    hostel: boolean;
    library: boolean;
    labs: boolean;
    wifi: boolean;
    sports: boolean;
    placement: boolean;
  };
  placementRate: string;
  cutoffRank?: number;
  website: string;
}

const CollegeFinder = () => {
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    course: '',
    maxFees: ''
  });
  const [colleges, setColleges] = useState<College[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string>("");

  const collegeData: College[] = [
    {
      id: '1',
      name: 'National Institute of Technology, Srinagar (NIT Srinagar)',
      location: 'Srinagar, Jammu & Kashmir',
      distance: '6 km from Lal Chowk',
      type: 'Government',
      courses: ['Computer Science', 'Mechanical', 'Electrical', 'Civil', 'Electronics'],
      fees: '₹1,80,000/year',
      rating: 4.6,
      established: 1960,
      studentStrength: '5,000+',
      facilities: { hostel: true, library: true, labs: true, wifi: true, sports: true, placement: true },
      placementRate: '90%',
      cutoffRank: 12000,
      website: 'https://nitsri.ac.in'
    },
    {
      id: '2',
      name: 'University of Kashmir',
      location: 'Hazratbal, Srinagar, Jammu & Kashmir',
      distance: '9 km from Lal Chowk',
      type: 'Government',
      courses: ['BA', 'B.Com', 'BSc', 'MBA', 'MCA', 'Law'],
      fees: '₹15,000-30,000/year',
      rating: 4.3,
      established: 1948,
      studentStrength: '10,000+',
      facilities: { hostel: true, library: true, labs: true, wifi: true, sports: true, placement: true },
      placementRate: '65%',
      website: 'https://www.kashmiruniversity.net'
    },
    {
      id: '3',
      name: 'Cluster University Srinagar',
      location: 'Srinagar, Jammu & Kashmir',
      distance: '4 km from Lal Chowk',
      type: 'Government',
      courses: ['BA', 'BSc', 'B.Com', 'BBA', 'BCA'],
      fees: '₹12,000-25,000/year',
      rating: 4.0,
      established: 2016,
      studentStrength: '6,000+',
      facilities: { hostel: false, library: true, labs: true, wifi: true, sports: true, placement: true },
      placementRate: '55%',
      website: 'https://www.cusrinagar.edu.in'
    },
    {
      id: '4',
      name: 'Sher-e-Kashmir University of Agricultural Sciences & Technology (SKUAST-K)',
      location: 'Shalimar, Srinagar, Jammu & Kashmir',
      distance: '14 km from Lal Chowk',
      type: 'Government',
      courses: ['Agriculture', 'Horticulture', 'Veterinary Sciences', 'Food Technology'],
      fees: '₹30,000-60,000/year',
      rating: 4.4,
      established: 1982,
      studentStrength: '3,500+',
      facilities: { hostel: true, library: true, labs: true, wifi: true, sports: true, placement: true },
      placementRate: '70%',
      website: 'https://www.skuastkashmir.ac.in'
    },
    {
      id: '5',
      name: 'Islamic University of Science & Technology (IUST)',
      location: 'Awantipora, Pulwama, Jammu & Kashmir',
      distance: '32 km from Srinagar',
      type: 'Government',
      courses: ['Engineering', 'Computer Science', 'Architecture', 'Management', 'Humanities'],
      fees: '₹70,000-1,20,000/year',
      rating: 4.1,
      established: 2005,
      studentStrength: '4,000+',
      facilities: { hostel: true, library: true, labs: true, wifi: true, sports: true, placement: true },
      placementRate: '68%',
      website: 'https://www.iust.ac.in'
    },
    {
      id: '6',
      name: 'Government Medical College, Srinagar (GMC Srinagar)',
      location: 'Karan Nagar, Srinagar, Jammu & Kashmir',
      distance: '3 km from Lal Chowk',
      type: 'Government',
      courses: ['MBBS', 'MD', 'MS', 'Allied Health'],
      fees: '₹85,000/year',
      rating: 4.5,
      established: 1959,
      studentStrength: '1,200+',
      facilities: { hostel: true, library: true, labs: true, wifi: true, sports: false, placement: true },
      placementRate: '95%',
      cutoffRank: 18000,
      website: 'https://gmcs.edu.in'
    },
    {
      id: '7',
      name: 'University of Jammu',
      location: 'Jammu, Jammu & Kashmir',
      distance: '5 km from Jammu Tawi',
      type: 'Government',
      courses: ['Arts', 'Science', 'Commerce', 'Management', 'Law'],
      fees: '₹20,000-40,000/year',
      rating: 4.2,
      established: 1969,
      studentStrength: '12,000+',
      facilities: { hostel: true, library: true, labs: true, wifi: true, sports: true, placement: true },
      placementRate: '62%',
      website: 'https://www.jammuuniversity.ac.in'
    },
    {
      id: '8',
      name: 'Sher-e-Kashmir University of Agricultural Sciences & Technology (SKUAST-J)',
      location: 'Chatha, Jammu, Jammu & Kashmir',
      distance: '8 km from Jammu Airport',
      type: 'Government',
      courses: ['Agriculture', 'Veterinary Sciences', 'Dairy Technology'],
      fees: '₹35,000-65,000/year',
      rating: 4.0,
      established: 1999,
      studentStrength: '2,000+',
      facilities: { hostel: true, library: true, labs: true, wifi: true, sports: true, placement: true },
      placementRate: '66%',
      website: 'https://www.skuast.org'
    }
  ];

  const handleSearch = () => {
    let filtered = collegeData;

    // Filter by location
    if (filters.location && filters.location !== 'All') {
      filtered = filtered.filter(college => 
        college.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Filter by type
    if (filters.type && filters.type !== 'All') {
      filtered = filtered.filter(college => college.type === filters.type);
    }

    // Filter by course
    if (filters.course && filters.course !== 'All') {
      filtered = filtered.filter(college => 
        college.courses.some(course => 
          course.toLowerCase().includes(filters.course.toLowerCase())
        )
      );
    }

    // Filter by max fees
    if (filters.maxFees) {
      const maxFees = parseFloat(filters.maxFees) * 100000; // Convert lakhs to rupees
      filtered = filtered.filter(college => {
        const collegeFees = parseFloat(college.fees.replace(/₹|,|\/year/g, ''));
        return collegeFees <= maxFees;
      });
    }

    setColleges(filtered);
    // derive selected city for map centering
    const city = filters.location && filters.location !== 'All' ? filters.location : '';
    setSelectedCity(city);
    setShowResults(true);
  };

  const resetFilters = () => {
    setFilters({
      location: '',
      type: '',
      course: '',
      maxFees: ''
    });
    setColleges([]);
    setShowResults(false);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Government': return 'bg-primary text-primary-foreground';
      case 'Private': return 'bg-accent text-accent-foreground';
      case 'Deemed': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  if (showResults) {
    return (
      <Layout>
        <div className="container py-12">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-8">
              <div className="inline-flex p-4 rounded-full bg-accent/10 mb-4">
                <MapPin className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-3xl font-bold mb-4">College Search Results</h1>
              <p className="text-lg text-muted-foreground">
                Found <span className="font-semibold text-primary">{colleges.length}</span> colleges matching your criteria
              </p>
            </div>

            {/* Map Section */}
            <div className="mb-8">
              <MapColleges
                apiKey={"12af8aa2bccb4d75ad4781235c452411"}
                selectedCity={selectedCity}
                colleges={colleges}
                height="420px"
              />
            </div>

            {colleges.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <h3 className="text-xl font-semibold mb-4">No Colleges Found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search criteria to find more options.
                  </p>
                  <Button onClick={resetFilters}>Search Again</Button>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
                  {colleges.map((college) => (
                    <Card key={college.id} className="hover:shadow-elegant transition-all duration-300">
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <Badge className={getTypeColor(college.type)}>
                            {college.type}
                          </Badge>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-500 mr-1" />
                            <span className="font-semibold text-sm">{college.rating}/5</span>
                          </div>
                        </div>
                        <CardTitle className="text-lg">{college.name}</CardTitle>
                        <CardDescription>
                          <div className="flex items-center mb-1">
                            <MapPin className="h-4 w-4 mr-1" />
                            {college.location}
                          </div>
                          <p className="text-xs text-muted-foreground">{college.distance}</p>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="font-medium text-muted-foreground">Established</p>
                              <p>{college.established}</p>
                            </div>
                            <div>
                              <p className="font-medium text-muted-foreground">Students</p>
                              <p>{college.studentStrength}</p>
                            </div>
                            <div>
                              <p className="font-medium text-muted-foreground">Fees</p>
                              <p className="text-success font-semibold">{college.fees}</p>
                            </div>
                            <div>
                              <p className="font-medium text-muted-foreground">Placement</p>
                              <p className="text-primary font-semibold">{college.placementRate}</p>
                            </div>
                          </div>

                          <div>
                            <p className="font-medium text-muted-foreground mb-2">Popular Courses</p>
                            <div className="flex flex-wrap gap-1">
                              {college.courses.slice(0, 3).map((course, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {course}
                                </Badge>
                              ))}
                              {college.courses.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{college.courses.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>

                          <div>
                            <p className="font-medium text-muted-foreground mb-2">Facilities</p>
                            <div className="flex flex-wrap gap-2">
                              {college.facilities.hostel && (
                                <div className="flex items-center text-xs text-success">
                                  <Home className="h-3 w-3 mr-1" />
                                  Hostel
                                </div>
                              )}
                              {college.facilities.labs && (
                                <div className="flex items-center text-xs text-primary">
                                  <FlaskConical className="h-3 w-3 mr-1" />
                                  Labs
                                </div>
                              )}
                              {college.facilities.wifi && (
                                <div className="flex items-center text-xs text-accent">
                                  <Wifi className="h-3 w-3 mr-1" />
                                  WiFi
                                </div>
                              )}
                            </div>
                          </div>

                          <Separator />

                          <Button asChild className="w-full">
                            <a href={college.website} target="_blank" rel="noopener noreferrer">
                              View Details
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="text-center">
                  <Button onClick={resetFilters} variant="outline" className="mr-4">
                    <Filter className="mr-2 h-4 w-4" />
                    Refine Search
                  </Button>
                  <Button asChild>
                    <a href="/rank-predictor">Check Admission Chances</a>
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
            <div className="inline-flex p-4 rounded-full bg-accent/10 mb-4">
              <MapPin className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-4xl font-bold mb-4">College Finder</h1>
            <p className="text-lg text-muted-foreground">
              Discover colleges near you with detailed information about facilities, 
              courses, and admission requirements.
            </p>
          </div>

          <Card className="bg-gradient-card border-0 shadow-elegant">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Search Colleges</CardTitle>
              <CardDescription className="text-center">
                Filter colleges based on your preferences and location
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Preferred Location</Label>
                  <Select value={filters.location} onValueChange={(value) => setFilters({...filters, location: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Locations</SelectItem>
                      <SelectItem value="Srinagar">Srinagar</SelectItem>
                      <SelectItem value="Jammu">Jammu</SelectItem>
                      <SelectItem value="Pulwama">Pulwama</SelectItem>
                      <SelectItem value="Baramulla">Baramulla</SelectItem>
                      <SelectItem value="Anantnag">Anantnag</SelectItem>
                      <SelectItem value="Budgam">Budgam</SelectItem>
                      <SelectItem value="Kupwara">Kupwara</SelectItem>
                      <SelectItem value="Kathua">Kathua</SelectItem>
                      <SelectItem value="Udhampur">Udhampur</SelectItem>
                      <SelectItem value="Ganderbal">Ganderbal</SelectItem>
                      <SelectItem value="Bandipora">Bandipora</SelectItem>
                      <SelectItem value="Samba">Samba</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">College Type</Label>
                  <Select value={filters.type} onValueChange={(value) => setFilters({...filters, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Types</SelectItem>
                      <SelectItem value="Government">Government</SelectItem>
                      <SelectItem value="Private">Private</SelectItem>
                      <SelectItem value="Deemed">Deemed University</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="course">Course/Stream</Label>
                  <Select value={filters.course} onValueChange={(value) => setFilters({...filters, course: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select course" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Courses</SelectItem>
                      <SelectItem value="Engineering">Engineering</SelectItem>
                      <SelectItem value="Medical">Medical</SelectItem>
                      <SelectItem value="Commerce">Commerce</SelectItem>
                      <SelectItem value="Arts">Arts</SelectItem>
                      <SelectItem value="Science">Science</SelectItem>
                      <SelectItem value="Management">Management</SelectItem>
                      <SelectItem value="Law">Law</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fees">Max Annual Fees (in Lakhs)</Label>
                  <Input
                    id="fees"
                    type="number"
                    placeholder="e.g., 2.5"
                    value={filters.maxFees}
                    onChange={(e) => setFilters({...filters, maxFees: e.target.value})}
                  />
                </div>
              </div>

              <Button 
                onClick={handleSearch} 
                className="w-full text-lg py-6"
              >
                Search Colleges
                <MapPin className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <Card className="bg-muted/30 border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary mr-2" />
                  <span className="font-semibold">Local Focus</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  We prioritize colleges in Chhattisgarh and nearby states, 
                  focusing on accessibility for rural and semi-urban students.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CollegeFinder;