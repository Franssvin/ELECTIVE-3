import { useState } from "react";
import { Calendar, Users, Clock, MapPin, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Calendar as CalendarComponent } from "./ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Van } from "./VanCard";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  van: Van | null;
  onConfirm: (bookingData: any) => void;
}

const DEPARTURE_TIMES = [
  "06:00 AM",
  "08:00 AM",
  "10:00 AM",
  "12:00 PM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
];

export function BookingModal({ open, onClose, van, onConfirm }: BookingModalProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState("08:00 AM");
  const [seats, setSeats] = useState("1");
  const [pickupPoint, setPickupPoint] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  if (!van) return null;

  const handleConfirm = async () => {
    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onConfirm({
      vanId: van.id,
      date,
      time,
      seats: parseInt(seats),
      pickupPoint,
      totalPrice: van.pricePerSeat * parseInt(seats),
    });
    
    setIsProcessing(false);
    onClose();
    
    // Reset form
    setDate(new Date());
    setTime("08:00 AM");
    setSeats("1");
    setPickupPoint("");
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book {van.name}</DialogTitle>
          <DialogDescription>
            Complete your booking details below
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
            <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="text-muted-foreground">Route</p>
              <p>{van.route}</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Select Date</Label>
            <CalendarComponent
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(date) => date < new Date()}
              className="rounded-md border"
            />
          </div>

          <div className="space-y-2">
            <Label>Departure Time</Label>
            <Select value={time} onValueChange={setTime}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DEPARTURE_TIMES.map((departureTime) => (
                  <SelectItem key={departureTime} value={departureTime}>
                    {departureTime}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Number of Seats</Label>
            <Select value={seats} onValueChange={setSeats}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: van.capacity }, (_, i) => i + 1).map((num) => (
                  <SelectItem key={num} value={num.toString()}>
                    {num} {num === 1 ? "seat" : "seats"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Pickup Point</Label>
            <Select value={pickupPoint} onValueChange={setPickupPoint}>
              <SelectTrigger>
                <SelectValue placeholder="Select pickup location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="San Jose Terminal, Puerto Princesa">San Jose Terminal</SelectItem>
                <SelectItem value="Robinsons Place Palawan">Robinsons Place Palawan</SelectItem>
                <SelectItem value="SM City Puerto Princesa">SM City Puerto Princesa</SelectItem>
                <SelectItem value="Puerto Princesa International Airport">Airport</SelectItem>
                <SelectItem value="City Baywalk">City Baywalk</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
            <span>Total Price</span>
            <span className="text-primary">
              ₱{van.pricePerSeat * parseInt(seats)}
            </span>
          </div>

          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className="flex-1" 
              onClick={onClose}
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-primary"
              onClick={handleConfirm}
              disabled={!pickupPoint || !date || isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                "Confirm Booking"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}