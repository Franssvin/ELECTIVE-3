import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Award,
  Star,
  Upload,
  Edit,
  Shield,
  Car,
} from "lucide-react";

interface DriverProfileProps {
  driverData: {
    name: string;
    email: string;
    phone: string;
    photo: string;
    licenseNumber: string;
    rating: number;
    totalTrips: number;
    address: string;
    dateJoined: string;
  };
}

export function DriverProfile({ driverData }: DriverProfileProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl">Driver Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and credentials</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Overview */}
        <div className="space-y-6">
          {/* Profile Card */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={driverData.photo} alt={driverData.name} />
                    <AvatarFallback className="bg-primary text-white text-2xl">
                      {driverData.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <Button 
                    size="icon" 
                    className="absolute bottom-0 right-0 h-8 w-8 rounded-full"
                    variant="default"
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
                <div>
                  <h3 className="text-xl">{driverData.name}</h3>
                  <p className="text-sm text-muted-foreground">{driverData.email}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  <span className="text-lg">{driverData.rating}</span>
                  <span className="text-sm text-muted-foreground ml-1">
                    ({driverData.totalTrips} trips)
                  </span>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  <Shield className="h-3 w-3 mr-1" />
                  Verified Driver
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Stats Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Performance Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Completion Rate</span>
                  <span className="text-sm">98%</span>
                </div>
                <Progress value={98} />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">On-Time Rate</span>
                  <span className="text-sm">95%</span>
                </div>
                <Progress value={95} />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Customer Satisfaction</span>
                  <span className="text-sm">96%</span>
                </div>
                <Progress value={96} />
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Award className="h-4 w-4" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "100 Trips Milestone", icon: "🎯", earned: true },
                { name: "5-Star Rating", icon: "⭐", earned: true },
                { name: "Safety Champion", icon: "🛡️", earned: true },
                { name: "500 Trips", icon: "🚐", earned: false },
              ].map((achievement, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-3 p-2 rounded-lg ${
                    achievement.earned ? 'bg-primary/5' : 'bg-muted/30 opacity-50'
                  }`}
                >
                  <span className="text-2xl">{achievement.icon}</span>
                  <span className="text-sm">{achievement.name}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <Input id="fullName" value={driverData.name} readOnly />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" value={driverData.email} readOnly />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <Input id="phone" value={driverData.phone} readOnly />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <Input id="address" value={driverData.address} readOnly />
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Member since: <span className="font-medium text-foreground">{driverData.dateJoined}</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* License & Vehicle Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>License & Vehicle Details</CardTitle>
                  <CardDescription>Your professional credentials</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Update
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="license">Driver's License Number</Label>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    <Input id="license" value={driverData.licenseNumber} readOnly />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="licenseExpiry">License Expiry</Label>
                  <Input id="licenseExpiry" value="Dec 15, 2026" readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicle">Assigned Vehicle</Label>
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-muted-foreground" />
                    <Input id="vehicle" value="Toyota Hiace Grandia" readOnly />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="plateNumber">Plate Number</Label>
                  <Input id="plateNumber" value="ABC 1234" readOnly />
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
                <Shield className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-green-900">Verified Credentials</p>
                  <p className="text-xs text-green-700">All documents have been verified by VanEase</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ratings & Reviews Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Ratings Overview</CardTitle>
              <CardDescription>How passengers rate your service</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-5xl mb-2">{driverData.rating}</div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`h-5 w-5 ${
                            star <= driverData.rating 
                              ? 'fill-amber-400 text-amber-400' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">Based on 203 reviews</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { category: "Driving Safety", rating: 4.9 },
                    { category: "Punctuality", rating: 4.8 },
                    { category: "Friendliness", rating: 5.0 },
                    { category: "Vehicle Condition", rating: 4.7 },
                  ].map((item, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm">{item.category}</span>
                        <span className="text-sm">{item.rating}</span>
                      </div>
                      <Progress value={(item.rating / 5) * 100} />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
