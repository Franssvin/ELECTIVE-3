import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  DollarSign, 
  MapPin, 
  Star, 
  Users, 
  Calendar,
  TrendingUp,
  Navigation,
  Clock,
  Award,
} from "lucide-react";

interface DriverDashboardProps {
  driverData: {
    name: string;
    email: string;
    phone: string;
    photo: string;
    licenseNumber: string;
    rating: number;
    totalTrips: number;
    totalEarnings: number;
    pendingBalance: number;
    currentRoute: string;
    vanPlateNumber: string;
  };
}

export function DriverDashboard({ driverData }: DriverDashboardProps) {
  const stats = [
    {
      title: "Total Earnings",
      value: `₱${driverData.totalEarnings.toLocaleString()}`,
      icon: DollarSign,
      trend: "+12% from last month",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Pending Balance",
      value: `₱${driverData.pendingBalance.toLocaleString()}`,
      icon: TrendingUp,
      trend: "Ready for withdrawal",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Total Trips",
      value: driverData.totalTrips.toString(),
      icon: Navigation,
      trend: "156 this month",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Average Rating",
      value: driverData.rating.toFixed(1),
      icon: Star,
      trend: "Based on 203 reviews",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Welcome back, {driverData.name.split(' ')[0]}!</h1>
          <p className="text-muted-foreground">Here's your performance overview</p>
        </div>
        <Avatar className="h-16 w-16">
          <AvatarImage src={driverData.photo} alt={driverData.name} />
          <AvatarFallback className="bg-primary text-white">
            {driverData.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.trend}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Current Route Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Current Route Assignment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-lg">{driverData.currentRoute}</p>
                <p className="text-sm text-muted-foreground">Van Plate: {driverData.vanPlateNumber}</p>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                Active
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm">Estimated Time</p>
                  <p className="text-sm">5 hours 30 mins</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Navigation className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm">Distance</p>
                  <p className="text-sm">235 kilometers</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rating Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Rating Breakdown
            </CardTitle>
            <CardDescription>Your passenger feedback overview</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { stars: 5, count: 167, percentage: 82 },
              { stars: 4, count: 28, percentage: 14 },
              { stars: 3, count: 6, percentage: 3 },
              { stars: 2, count: 2, percentage: 1 },
              { stars: 1, count: 0, percentage: 0 },
            ].map((item) => (
              <div key={item.stars} className="flex items-center gap-3">
                <span className="text-sm w-8">{item.stars}★</span>
                <Progress value={item.percentage} className="flex-1" />
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {item.count}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Feedback */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Passenger Feedback</CardTitle>
            <CardDescription>What passengers are saying about you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                name: "Juan Dela Cruz",
                rating: 5,
                comment: "Very professional driver! Smooth and safe trip to El Nido.",
                date: "2 days ago",
              },
              {
                name: "Maria Santos",
                rating: 5,
                comment: "Excellent service. The van was clean and comfortable.",
                date: "5 days ago",
              },
              {
                name: "Pedro Reyes",
                rating: 4,
                comment: "Great driver, just a bit of delay on departure.",
                date: "1 week ago",
              },
            ].map((feedback, index) => (
              <div key={index} className="pb-4 border-b last:border-0 last:pb-0">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-sm">{feedback.name}</p>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="text-sm">{feedback.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{feedback.comment}</p>
                <p className="text-xs text-muted-foreground">{feedback.date}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
