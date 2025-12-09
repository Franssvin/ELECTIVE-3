import { Calendar, MapPin, Users, Phone, Star, Package } from "lucide-react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export interface Booking {
  id: string;
  vanName: string;
  route: string;
  date: string;
  seats: number;
  totalPrice: number;
  status: "confirmed" | "completed" | "cancelled";
  driverName: string;
  driverPhone: string;
  pickupPoint: string;
  driverPhoto?: string;
  rated?: boolean;
}

interface BookingHistoryProps {
  bookings: Booking[];
  onContactDriver: (booking: Booking) => void;
  onRateDriver?: (booking: Booking) => void;
  onManageBaggage?: (bookingId: string) => void;
  onTrackBaggage?: (bookingId: string) => void;
}

export function BookingHistory({ bookings, onContactDriver, onRateDriver, onManageBaggage, onTrackBaggage }: BookingHistoryProps) {
  const statusColors = {
    confirmed: "bg-primary text-white",
    completed: "bg-secondary text-white",
    cancelled: "bg-muted text-muted-foreground",
  };

  if (bookings.length === 0) {
    return (
      <div className="text-center py-12 space-y-3">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
          <Calendar className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-muted-foreground">No bookings yet</h3>
        <p className="text-sm text-muted-foreground">Book your first trip to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <Card key={booking.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <h4>{booking.vanName}</h4>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  <MapPin className="h-4 w-4" />
                  <span>{booking.route}</span>
                </div>
              </div>
              <Badge className={statusColors[booking.status]}>
                {booking.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Date</p>
                <p>{booking.date}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Seats</p>
                <p>{booking.seats}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Pickup</p>
                <p className="line-clamp-1">{booking.pickupPoint}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Total</p>
                <p className="text-primary">₱{booking.totalPrice}</p>
              </div>
            </div>

            {booking.status === "confirmed" && (
              <div className="pt-3 border-t border-border space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <p className="text-muted-foreground">Driver</p>
                    <p>{booking.driverName}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="gap-2"
                    onClick={() => onContactDriver(booking)}
                  >
                    <Phone className="h-4 w-4" />
                    Contact Driver
                  </Button>
                  {onManageBaggage && (
                    <Button
                      variant="outline"
                      className="gap-2"
                      onClick={() => onManageBaggage(booking.id)}
                    >
                      <Package className="h-4 w-4" />
                      Register Baggage
                    </Button>
                  )}
                </div>
                {onTrackBaggage && (
                  <Button
                    variant="secondary"
                    className="w-full gap-2"
                    size="sm"
                    onClick={() => onTrackBaggage(booking.id)}
                  >
                    <Package className="h-4 w-4" />
                    Track My Baggage
                  </Button>
                )}
              </div>
            )}

            {booking.status === "completed" && (
              <div className="pt-3 border-t border-border space-y-2">
                {onRateDriver && !booking.rated && (
                  <Button
                    className="w-full gap-2"
                    onClick={() => onRateDriver(booking)}
                  >
                    <Star className="h-4 w-4" />
                    Rate Your Experience
                  </Button>
                )}
                {booking.rated && (
                  <div className="text-center p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <p className="text-sm text-green-600">✓ Thank you for your feedback!</p>
                  </div>
                )}
                {onTrackBaggage && (
                  <Button
                    variant="outline"
                    className="w-full gap-2"
                    size="sm"
                    onClick={() => onTrackBaggage(booking.id)}
                  >
                    <Package className="h-4 w-4" />
                    View Baggage Status
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}