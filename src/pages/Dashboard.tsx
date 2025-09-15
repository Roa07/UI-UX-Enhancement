import { useState } from "react";
import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/ui/hero-section";
import { StatsCard } from "@/components/ui/stats-card";
import { WorkshopCard } from "@/components/ui/workshop-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Users, 
  BookOpen, 
  TrendingUp,
  Plus,
  MapPin
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const mockUser = {
  name: "Dr. Sarah Johnson",
  email: "sarah.johnson@university.edu",
  role: "instructor" as const,
  avatar: ""
};

const mockWorkshops = [
  {
    id: "1",
    title: "Introduction to Machine Learning",
    instructor: "Dr. Sarah Johnson",
    coordinator: "John Smith",
    date: "2024-01-15",
    time: "10:00 AM - 2:00 PM",
    location: "Computer Science Building, Room 101",
    status: "pending" as const,
    description: "A comprehensive introduction to machine learning concepts and applications."
  },
  {
    id: "2", 
    title: "Advanced Web Development",
    instructor: "Dr. Sarah Johnson",
    coordinator: "Emma Wilson",
    date: "2024-01-22",
    time: "2:00 PM - 6:00 PM", 
    location: "Engineering Building, Lab 203",
    status: "confirmed" as const,
    description: "Deep dive into modern web development frameworks and best practices."
  },
  {
    id: "3",
    title: "Data Science Fundamentals", 
    instructor: "Dr. Sarah Johnson",
    coordinator: "Michael Chen",
    date: "2024-01-10",
    time: "9:00 AM - 1:00 PM",
    location: "Mathematics Building, Room 305",
    status: "completed" as const,
    description: "Introduction to data science tools and methodologies."
  }
];

const Dashboard = () => {
  const [workshops, setWorkshops] = useState(mockWorkshops);
  const { toast } = useToast();

  const handleWorkshopAction = (id: string, action: string) => {
    setWorkshops(prev => prev.map(workshop => 
      workshop.id === id 
        ? { ...workshop, status: action as any }
        : workshop
    ));
    
    toast({
      title: "Workshop Updated",
      description: `Workshop has been ${action}ed successfully.`,
    });
  };

  const handleBookWorkshop = () => {
    toast({
      title: "Book New Workshop",
      description: "Workshop booking form will be implemented soon.",
    });
  };

  const handleViewStatistics = () => {
    toast({
      title: "Statistics",
      description: "Detailed statistics view will be implemented soon.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={mockUser}
        onLogout={() => toast({ title: "Logged out successfully" })}
      />
      
      <HeroSection
        title="Welcome back, Dr. Johnson"
        subtitle="Manage your workshops, track statistics, and collaborate with coordinators."
        primaryAction={{
          text: "Book New Workshop",
          onClick: handleBookWorkshop
        }}
        secondaryAction={{
          text: "View Statistics", 
          onClick: handleViewStatistics
        }}
      />

      <main className="container mx-auto px-4 py-12">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatsCard
            title="Total Workshops"
            value="24"
            icon={BookOpen}
            description="This month"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Pending Requests"
            value="3"
            icon={Calendar}
            description="Awaiting response"
          />
          <StatsCard
            title="Active Coordinators"
            value="8"
            icon={Users}
            description="Collaborating"
            trend={{ value: 5, isPositive: true }}
          />
          <StatsCard
            title="Success Rate"
            value="94%"
            icon={TrendingUp}
            description="Workshop completion"
            trend={{ value: 2, isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Workshops */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Workshops</CardTitle>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Workshop
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {workshops.map((workshop) => (
                    <WorkshopCard
                      key={workshop.id}
                      {...workshop}
                      userRole="instructor"
                      onAccept={(id) => handleWorkshopAction(id, "confirmed")}
                      onReject={(id) => handleWorkshopAction(id, "rejected")}
                      onPostpone={(id) => handleWorkshopAction(id, "pending")}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Upcoming */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Workshop
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  View Coordinators
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MapPin className="w-4 h-4 mr-2" />
                  Venue Booking
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Analytics
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upcoming This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-workshop-confirmed rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Advanced Web Dev</p>
                      <p className="text-xs text-muted-foreground">Jan 22, 2:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-workshop-pending rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">ML Introduction</p>
                      <p className="text-xs text-muted-foreground">Jan 15, 10:00 AM</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;