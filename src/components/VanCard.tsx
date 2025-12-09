import { MapPin, Users, Star, Wifi, Wind, Package } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Van {
  id: string;
  name: string;
  route: string;
  capacity: number;
  pricePerSeat: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  plateNumber?: string;
  amenities: string[];
  driver: {
    name: string;
    rating: number;
    phone?: string;
    photo?: string;
  };
}

interface VanCardProps {
  van: Van;
  onBook: (van: Van) => void;
  onViewDetails: (van: Van) => void;
}

export function VanCard({ van, onBook, onViewDetails }: VanCardProps) {
  const amenityIcons: Record<string, any> = {
    "Air-conditioned": Wind,
    "WiFi Available": Wifi,
    "Luggage Space": Package,
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
      <div className="relative h-48 overflow-hidden" onClick={() => onViewDetails(van)}>
        <ImageWithFallback
          src={van.imageUrl}
          alt={van.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-3 right-3 bg-white text-foreground">
          ₱{van.pricePerSeat}/seat
        </Badge>
      </div>
      <CardContent className="p-4 space-y-3">
        <div onClick={() => onViewDetails(van)}>
          <h3 className="line-clamp-1">{van.name}</h3>
          <div className="flex items-center gap-1 text-muted-foreground mt-1">
            <MapPin className="h-4 w-4" />
            <span className="text-sm line-clamp-1">{van.route}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span>{van.rating}</span>
            </div>
            <span className="text-muted-foreground">({van.reviews})</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{van.capacity} seats</span>
          </div>
        </div>

        <div className="flex gap-2">
          {van.amenities.slice(0, 3).map((amenity) => {
            const Icon = amenityIcons[amenity];
            return Icon ? (
              <div
                key={amenity}
                className="flex items-center gap-1 text-xs text-muted-foreground"
              >
                <Icon className="h-3.5 w-3.5" />
              </div>
            ) : null;
          })}
        </div>

        <div className="pt-2 border-t border-border">
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onViewDetails(van)}
            >
              View Details
            </Button>
            <Button className="flex-1 bg-primary" onClick={() => onBook(van)}>
              Book Van
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}