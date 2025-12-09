import { Star, Phone, MessageCircle, Shield, Award } from "lucide-react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export interface Driver {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  experience: string;
  verified: boolean;
  phoneNumber: string;
  avatarUrl?: string;
  completedTrips: number;
  specialties: string[];
}

interface DriverProfileCardProps {
  driver: Driver;
  onContact: (driver: Driver) => void;
  onHire: (driver: Driver) => void;
}

export function DriverProfileCard({ driver, onContact, onHire }: DriverProfileCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={driver.avatarUrl} alt={driver.name} />
            <AvatarFallback className="bg-primary text-white">
              {driver.name.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <h3>{driver.name}</h3>
              {driver.verified && (
                <Badge variant="secondary" className="gap-1">
                  <Shield className="h-3 w-3" />
                  Verified
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span>{driver.rating}</span>
                <span className="text-muted-foreground">({driver.reviews})</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Award className="h-4 w-4" />
                <span>{driver.completedTrips} trips</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">Experience</p>
          <p className="text-sm">{driver.experience}</p>
        </div>

        {driver.specialties.length > 0 && (
          <div>
            <p className="text-sm text-muted-foreground mb-2">Specialties</p>
            <div className="flex flex-wrap gap-2">
              {driver.specialties.map((specialty) => (
                <Badge key={specialty} variant="outline">
                  {specialty}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            className="flex-1 gap-2"
            onClick={() => onContact(driver)}
          >
            <MessageCircle className="h-4 w-4" />
            Contact Driver
          </Button>
          <Button className="flex-1 bg-accent" onClick={() => onHire(driver)}>
            Hire Driver
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}