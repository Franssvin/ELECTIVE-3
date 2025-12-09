import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { 
  Calendar, 
  Users, 
  MapPin, 
  Phone, 
  Mail,
  CheckCircle2,
  Clock,
  XCircle,
  ChevronRight,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface PassengerBooking {
  id: string;
  passengerName: string;
  passengerEmail: string;
  passengerPhone: string;
  seatsBooked: number;
  route: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "completed" | "cancelled";
  totalAmount: number;
  pickupLocation: string;
}

const mockBookings: PassengerBooking[] = [
  {
    id: "BK001",
    passengerName: "Juan Dela Cruz",
    passengerEmail: "juan@email.com",
    passengerPhone: "+63 917 123 4567",
    seatsBooked: 2,
    route: "Puerto Princesa → El Nido",
    date: "Oct 22, 2025",
    time: "06:00 AM",
    status: "confirmed",
    totalAmount: 900,
    pickupLocation: "Robinsons Place Palawan",
  },
  {
    id: "BK002",
    passengerName: "Maria Santos",
    passengerEmail: "maria@email.com",
    passengerPhone: "+63 918 234 5678",
    seatsBooked: 1,
    route: "Puerto Princesa → El Nido",
    date: "Oct 22, 2025",
    time: "06:00 AM",
    status: "confirmed",
    totalAmount: 450,
    pickupLocation: "SM City Puerto Princesa",
  },
  {
    id: "BK003",
    passengerName: "Pedro Reyes",
    passengerEmail: "pedro@email.com",
    passengerPhone: "+63 919 345 6789",
    seatsBooked: 3,
    route: "Puerto Princesa → El Nido",
    date: "Oct 22, 2025",
    time: "06:00 AM",
    status: "pending",
    totalAmount: 1350,
    pickupLocation: "Puerto Princesa Airport",
  },
  {
    id: "BK004",
    passengerName: "Ana Gonzales",
    passengerEmail: "ana@email.com",
    passengerPhone: "+63 920 456 7890",
    seatsBooked: 2,
    route: "Puerto Princesa → El Nido",
    date: "Oct 19, 2025",
    time: "06:00 AM",
    status: "completed",
    totalAmount: 900,
    pickupLocation: "Robinsons Place Palawan",
  },
];

export function DriverBookings() {
  const getStatusBadge = (status: PassengerBooking["status"]) => {
    const variants = {
      confirmed: { color: "bg-green-50 text-green-700 border-green-200", icon: CheckCircle2 },
      pending: { color: "bg-yellow-50 text-yellow-700 border-yellow-200", icon: Clock },
      completed: { color: "bg-blue-50 text-blue-700 border-blue-200", icon: CheckCircle2 },
      cancelled: { color: "bg-red-50 text-red-700 border-red-200", icon: XCircle },
    };
    const variant = variants[status];
    const Icon = variant.icon;
    
    return (
      <Badge variant="outline" className={variant.color}>
        <Icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const renderBookingCard = (booking: PassengerBooking) => (
    <Card key={booking.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary text-white">
                {booking.passengerName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{booking.passengerName}</p>
              <p className="text-sm text-muted-foreground">ID: {booking.id}</p>
            </div>
          </div>
          {getStatusBadge(booking.status)}
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{booking.route}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{booking.date} at {booking.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{booking.seatsBooked} {booking.seatsBooked === 1 ? 'seat' : 'seats'}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Pickup: {booking.pickupLocation}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <p className="text-sm text-muted-foreground">Total Amount</p>
            <p className="text-lg font-medium text-primary">₱{booking.totalAmount}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Call
            </Button>
            <Button variant="outline" size="sm">
              <Mail className="h-4 w-4 mr-2" />
              Message
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const confirmedBookings = mockBookings.filter(b => b.status === "confirmed");
  const pendingBookings = mockBookings.filter(b => b.status === "pending");
  const completedBookings = mockBookings.filter(b => b.status === "completed");
  const totalSeatsBooked = confirmedBookings.reduce((sum, b) => sum + b.seatsBooked, 0);
  const availableSeats = 12 - totalSeatsBooked;

  return (
    <div className="space-y-6">
      {/* Header with Available Seats */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Bookings & Reservations</h1>
          <p className="text-muted-foreground">Manage your passenger bookings</p>
        </div>
        <Card className="w-48">
          <CardContent className="p-4">
            <div className="text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
              <p className="text-2xl">{availableSeats}/{12}</p>
              <p className="text-sm text-muted-foreground">Available Seats</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Bookings</p>
                <p className="text-2xl">{mockBookings.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Confirmed</p>
                <p className="text-2xl">{confirmedBookings.length}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl">{pendingBookings.length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Seats Booked</p>
                <p className="text-2xl">{totalSeatsBooked}</p>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bookings Tabs */}
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upcoming">
            Upcoming ({confirmedBookings.length})
          </TabsTrigger>
          <TabsTrigger value="pending">
            Pending ({pendingBookings.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedBookings.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4 mt-6">
          {confirmedBookings.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No upcoming bookings</p>
              </CardContent>
            </Card>
          ) : (
            confirmedBookings.map(renderBookingCard)
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4 mt-6">
          {pendingBookings.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Clock className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No pending bookings</p>
              </CardContent>
            </Card>
          ) : (
            pendingBookings.map(renderBookingCard)
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4 mt-6">
          {completedBookings.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No completed bookings</p>
              </CardContent>
            </Card>
          ) : (
            completedBookings.map(renderBookingCard)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
