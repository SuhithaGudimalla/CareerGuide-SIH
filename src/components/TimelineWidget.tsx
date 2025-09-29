import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, AlertCircle, Clock, MapPin } from "lucide-react";

interface TimelineEvent {
  id: string;
  title: string;
  type: 'exam' | 'admission' | 'scholarship' | 'counseling' | 'personal' | 'jk-specific';
  date: Date;
  priority: 'high' | 'medium' | 'low';
  description: string;
  organization?: string;
  location?: string;
}

const TimelineWidget = () => {
  // Sample upcoming events for the widget
  const upcomingEvents: TimelineEvent[] = [
    {
      id: '1',
      title: 'J&K Board Class 12th Results',
      type: 'jk-specific',
      date: new Date('2025-11-15'),
      priority: 'high',
      description: 'Declaration of Class 12th results by J&K State Board',
      organization: 'J&K State Board of School Education',
      location: 'Jammu & Kashmir'
    },
    {
      id: '2',
      title: 'SSC CGL 2025-26 Registration',
      type: 'exam',
      date: new Date('2025-12-15'),
      priority: 'high',
      description: 'Combined Graduate Level examination registration',
      organization: 'Staff Selection Commission',
      location: 'All India'
    },
    {
      id: '3',
      title: 'J&K Scholarship Application',
      type: 'scholarship',
      date: new Date('2025-12-31'),
      priority: 'high',
      description: 'Last date for J&K state scholarship applications',
      organization: 'J&K Higher Education Department',
      location: 'Jammu & Kashmir'
    },
    {
      id: '4',
      title: 'University of Kashmir Admission',
      type: 'admission',
      date: new Date('2025-12-20'),
      priority: 'high',
      description: 'Last date for UG/PG admissions',
      organization: 'University of Kashmir',
      location: 'Srinagar, J&K'
    },
    {
      id: '5',
      title: 'UPSC Civil Services Prelims 2026',
      type: 'exam',
      date: new Date('2026-05-26'),
      priority: 'high',
      description: 'Preliminary examination for Civil Services',
      organization: 'Union Public Service Commission',
      location: 'All India'
    }
  ];

  const getDaysRemaining = (date: Date) => {
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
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
      case 'exam': return 'text-primary';
      case 'admission': return 'text-accent';
      case 'scholarship': return 'text-success';
      case 'counseling': return 'text-warning';
      case 'jk-specific': return 'text-destructive';
      case 'personal': return 'text-secondary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <Card className="bg-gradient-card border-0 shadow-elegant">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
          </div>
          <Badge variant="outline" className="text-xs">
            {upcomingEvents.length} events
          </Badge>
        </div>
        <CardDescription>
          Important dates you shouldn't miss
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingEvents.slice(0, 3).map((event) => {
            const daysLeft = getDaysRemaining(event.date);
            return (
              <div key={event.id} className="flex items-center justify-between p-3 bg-background/50 rounded-lg hover:bg-background/80 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-sm truncate">{event.title}</h4>
                    <Badge className={`text-xs ${getPriorityColor(event.priority)}`}>
                      {event.priority}
                    </Badge>
                    {event.type === 'jk-specific' && (
                      <Badge variant="outline" className="text-xs text-destructive border-destructive">
                        J&K
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{event.date.toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}</span>
                    {event.location && (
                      <>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span className="truncate">{event.location}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end ml-2">
                  <div className={`text-sm font-bold ${
                    daysLeft < 0 ? 'text-destructive' : 
                    daysLeft <= 7 ? 'text-warning' : 'text-success'
                  }`}>
                    {daysLeft < 0 ? 'Expired' : daysLeft === 0 ? 'Today' : `${daysLeft}d`}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {daysLeft < 0 ? 'Overdue' : daysLeft === 0 ? 'Due' : 'left'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-4 pt-4 border-t">
          <Button asChild variant="outline" className="w-full">
            <Link to="/timeline">
              <Calendar className="h-4 w-4 mr-2" />
              View All Deadlines
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TimelineWidget;
