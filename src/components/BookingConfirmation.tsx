import { CheckCircle2, Calendar, Users, MapPin, Phone, Mail, CreditCard, Clock, Car, User } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BookingConfirmationProps {
  open: boolean;
  onClose: () => void;
  booking: {
    id: string;
    vanName: string;
    vanImage: string;
    plateNumber: string;
    route: string;
    date: string;
    time?: string;
    seats: number;
    totalPrice: number;
    pickupPoint: string;
    driverName: string;
    driverPhone: string;
    driverPhoto?: string;
    driverRating: number;
    paymentMethod?: string;
  } | null;
  onViewBookings: () => void;
}

export function BookingConfirmation({
  open,
  onClose,
  booking,
  onViewBookings,
}: BookingConfirmationProps) {
  if (!booking) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
          </div>
          <DialogTitle className="text-center">Booking Confirmed!</DialogTitle>
          <DialogDescription className="text-center">
            Your booking has been successfully confirmed. Check your email for details.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Booking ID */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Booking Reference</p>
            <p className="text-lg font-mono bg-muted px-4 py-2 rounded-lg inline-block">
              {booking.id}
            </p>
          </div>

          <Separator />

          {/* Van Details */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2">
              <Car className="h-5 w-5 text-primary" />
              Van Details
            </h3>
            <div className="flex gap-4">
              <div className="w-32 h-24 rounded-lg overflow-hidden shrink-0">
                <ImageWithFallback
                  src={booking.vanImage}
                  alt={booking.vanName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 space-y-2">
                <div>
                  <p className="text-sm text-muted-foreground">Van Model</p>
                  <p>{booking.vanName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Plate Number</p>
                  <p className="font-mono">{booking.plateNumber}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Driver Details */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Your Driver
            </h3>
            <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
              <Avatar className="h-16 w-16">
                <AvatarImage src={booking.driverPhoto} alt={booking.driverName} />
                <AvatarFallback className="bg-primary text-white">
                  {booking.driverName.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <div>
                  <p>{booking.driverName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">
                      ⭐ {booking.driverRating.toFixed(1)}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Verified Driver
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <a href={`tel:${booking.driverPhone}`} className="hover:text-primary transition-colors">
                    {booking.driverPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Trip Details */}
          <div className="space-y-4">
            <h3>Trip Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-muted-foreground">Date</p>
                  <p>{booking.date}</p>
                </div>
              </div>

              {booking.time && (
                <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                  <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-muted-foreground">Departure Time</p>
                    <p>{booking.time}</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <Users className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-muted-foreground">Seats Booked</p>
                  <p>{booking.seats} {booking.seats === 1 ? "seat" : "seats"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-muted-foreground">Pickup Point</p>
                  <p>{booking.pickupPoint}</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <div className="text-sm flex-1">
                <p className="text-muted-foreground">Route</p>
                <p>{booking.route}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Payment Summary */}
          <div className="space-y-4">
            <h3>Payment Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Seats ({booking.seats}x)</span>
                <span>₱{(booking.totalPrice / booking.seats).toFixed(2)} each</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Booking Fee</span>
                <span className="text-green-600">Free</span>
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <span>Total Amount</span>
                <span className="text-2xl text-primary">₱{booking.totalPrice}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CreditCard className="h-4 w-4" />
                <span>Payment Method: {booking.paymentMethod || "Pay to Driver"}</span>
              </div>
            </div>
          </div>

          {/* Important Notes */}
          <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
            <h4 className="flex items-center gap-2 text-accent mb-2">
              <Mail className="h-4 w-4" />
              Important Notes
            </h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• A confirmation email has been sent to your registered email</li>
              <li>• Please arrive at the pickup point 15 minutes before departure</li>
              <li>• Contact your driver if you need to make any changes</li>
              <li>• Show this booking reference to your driver</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                window.open(`tel:${booking.driverPhone}`);
              }}
            >
              <Phone className="h-4 w-4 mr-2" />
              Call Driver
            </Button>
            <Button
              className="flex-1 bg-primary"
              onClick={() => {
                onViewBookings();
                onClose();
              }}
            >
              View My Bookings
            </Button>
          </div>

          <Button
            variant="ghost"
            className="w-full"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}