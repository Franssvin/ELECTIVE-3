import { useState } from "react";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";
import { LoginForm } from "./components/LoginForm";
import { TopNav } from "./components/TopNav";
import { BottomNavMobile } from "./components/BottomNavMobile";
import { SearchFilters } from "./components/SearchFilters";
import { VanCard, Van } from "./components/VanCard";
import { DriverProfileCard, Driver } from "./components/DriverProfileCard";
import { BookingModal } from "./components/BookingModal";
import { BookingConfirmation } from "./components/BookingConfirmation";
import { BookingHistory, Booking } from "./components/BookingHistory";
import { AdminDashboard } from "./components/AdminDashboard";
import { ManageVans } from "./components/ManageVans";
import { ManageDrivers } from "./components/ManageDrivers";
import { AdminBookings } from "./components/AdminBookings";
import { DriverDashboard } from "./components/DriverDashboard";
import { DriverBookings } from "./components/DriverBookings";
import { DriverPayments } from "./components/DriverPayments";
import { DriverProfile } from "./components/DriverProfile";
import { BaggageRegistration, BaggageItem } from "./components/BaggageRegistration";
import { BaggageTracking } from "./components/BaggageTracking";
import { DriverBaggageManagement } from "./components/DriverBaggageManagement";
import { RatingModal, DriverRating } from "./components/RatingModal";
import { DriverRatingsDisplay } from "./components/DriverRatingsDisplay";
import { AdminRatingsManagement } from "./components/AdminRatingsManagement";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { 
  LayoutDashboard, 
  Car, 
  Users, 
  Calendar,
  Map,
  Grid,
  UserCircle2,
  LogOut,
  ArrowLeft,
  DollarSign,
  Award,
  Package,
  Star,
} from "lucide-react";

// Mock data for Puerto Princesa, Philippines
const mockVans: Van[] = [
  {
    id: "1",
    name: "Toyota Hiace Super Grandia",
    route: "Puerto Princesa → El Nido via Taytay",
    capacity: 12,
    pricePerSeat: 450,
    rating: 4.8,
    reviews: 156,
    plateNumber: "ABC 1234",
    imageUrl: "https://images.unsplash.com/photo-1521014710171-f44dfe788ece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUb3lvdGElMjBIaWFjZSUyMHZhbnxlbnwxfHx8fDE3NTk3MzI3MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    amenities: ["Air-conditioned", "WiFi Available", "Luggage Space"],
    driver: { 
      name: "Mang Rico Santos", 
      rating: 4.9,
      phone: "+63 917 123 4567",
      photo: "https://images.unsplash.com/photo-1626712211690-8de4fe30177c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGRyaXZlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTczMjI0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  },
  {
    id: "2",
    name: "Toyota Hiace Grandia",
    route: "Puerto Princesa → Port Barton Beach",
    capacity: 15,
    pricePerSeat: 300,
    rating: 4.6,
    reviews: 98,
    plateNumber: "XYZ 5678",
    imageUrl: "https://images.unsplash.com/photo-1658237345392-812d9a2d757d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHBhc3NlbmdlciUyMHZhbnxlbnwxfHx8fDE3NTk3MjczNzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    amenities: ["Air-conditioned", "Luggage Space"],
    driver: { 
      name: "Kuya Jun Reyes", 
      rating: 4.7,
      phone: "+63 918 234 5678",
      photo: "https://images.unsplash.com/photo-1626712211690-8de4fe30177c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGRyaXZlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTczMjI0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  },
  {
    id: "3",
    name: "Toyota Hiace Commuter Deluxe",
    route: "Puerto Princesa → Sabang Underground River",
    capacity: 12,
    pricePerSeat: 250,
    rating: 4.9,
    reviews: 203,
    plateNumber: "DEF 9012",
    imageUrl: "https://images.unsplash.com/photo-1521014710171-f44dfe788ece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUb3lvdGElMjBIaWFjZSUyMHZhbnxlbnwxfHx8fDE3NTk3MzI3MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    amenities: ["Air-conditioned", "WiFi Available", "Pet-friendly"],
    driver: { 
      name: "Ate Maria Cruz", 
      rating: 5.0,
      phone: "+63 919 345 6789",
      photo: "https://images.unsplash.com/photo-1626712211690-8de4fe30177c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGRyaXZlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTczMjI0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  },
  {
    id: "4",
    name: "Toyota Hiace GL Grandia",
    route: "Puerto Princesa → San Vicente (Long Beach)",
    capacity: 14,
    pricePerSeat: 380,
    rating: 4.7,
    reviews: 124,
    plateNumber: "GHI 3456",
    imageUrl: "https://images.unsplash.com/photo-1658237345392-812d9a2d757d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHBhc3NlbmdlciUyMHZhbnxlbnwxfHx8fDE3NTk3MjczNzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    amenities: ["Air-conditioned", "Luggage Space"],
    driver: { 
      name: "Kuya Eddie Gomez", 
      rating: 4.8,
      phone: "+63 920 456 7890",
      photo: "https://images.unsplash.com/photo-1626712211690-8de4fe30177c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGRyaXZlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTczMjI0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  },
  {
    id: "5",
    name: "Toyota Hiace Premium",
    route: "Puerto Princesa → Roxas & Coco Loco Island",
    capacity: 10,
    pricePerSeat: 420,
    rating: 4.8,
    reviews: 89,
    plateNumber: "JKL 7890",
    imageUrl: "https://images.unsplash.com/photo-1661220715153-95724e5f3500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2YW4lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTk3MzI2MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    amenities: ["Air-conditioned", "WiFi Available", "Luggage Space"],
    driver: { 
      name: "Mang Carlos Bautista", 
      rating: 4.7,
      phone: "+63 921 567 8901",
      photo: "https://images.unsplash.com/photo-1626712211690-8de4fe30177c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGRyaXZlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTczMjI0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  },
  {
    id: "6",
    name: "Toyota Hiace Super GL",
    route: "Puerto Princesa → Honda Bay",
    capacity: 8,
    pricePerSeat: 550,
    rating: 4.9,
    reviews: 167,
    plateNumber: "MNO 2345",
    imageUrl: "https://images.unsplash.com/photo-1521014710171-f44dfe788ece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUb3lvdGElMjBIaWFjZSUyMHZhbnxlbnwxfHx8fDE3NTk3MzI3MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    amenities: ["Air-conditioned", "WiFi Available", "Pet-friendly", "Luggage Space"],
    driver: { 
      name: "Sir Ramon dela Cruz", 
      rating: 5.0,
      phone: "+63 922 678 9012",
      photo: "https://images.unsplash.com/photo-1626712211690-8de4fe30177c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGRyaXZlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTczMjI0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  },
];

const mockDrivers: Driver[] = [
  {
    id: "1",
    name: "Mang Rico Santos",
    rating: 4.9,
    reviews: 156,
    experience: "12 years of professional driving",
    verified: true,
    phoneNumber: "+63 917 123 4567",
    completedTrips: 1240,
    specialties: ["El Nido Route", "Long Distance", "Tour Guide"],
  },
  {
    id: "2",
    name: "Kuya Jun Reyes",
    rating: 4.7,
    reviews: 98,
    experience: "8 years driving experience",
    verified: true,
    phoneNumber: "+63 918 234 5678",
    completedTrips: 856,
    specialties: ["Port Barton", "Beach Trips"],
  },
  {
    id: "3",
    name: "Ate Maria Cruz",
    rating: 5.0,
    reviews: 203,
    experience: "15 years professional driver",
    verified: true,
    phoneNumber: "+63 919 345 6789",
    completedTrips: 1580,
    specialties: ["Underground River", "Eco Tours", "Family Friendly"],
  },
  {
    id: "4",
    name: "Kuya Eddie Gomez",
    rating: 4.8,
    reviews: 124,
    experience: "10 years in tourism transport",
    verified: true,
    phoneNumber: "+63 920 456 7890",
    completedTrips: 1120,
    specialties: ["San Vicente", "Long Beach Tours"],
  },
];

const mockBookings: Booking[] = [
  {
    id: "BK2025001",
    vanName: "Toyota Hiace Super Grandia",
    route: "Puerto Princesa → El Nido via Taytay",
    date: "Oct 15, 2025",
    seats: 2,
    totalPrice: 900,
    status: "confirmed",
    driverName: "Mang Rico Santos",
    driverPhone: "+63 917 123 4567",
    pickupPoint: "San Jose Terminal, Puerto Princesa",
  },
  {
    id: "BK2025002",
    vanName: "Hyundai H350 Deluxe",
    route: "Puerto Princesa → Sabang Underground River",
    date: "Sep 28, 2025",
    seats: 4,
    totalPrice: 1000,
    status: "completed",
    driverName: "Ate Maria Cruz",
    driverPhone: "+63 919 345 6789",
    pickupPoint: "Robinsons Place Palawan",
  },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userRole, setUserRole] = useState<"user" | "admin" | "driver">("user");
  const [activeTab, setActiveTab] = useState("home");
  const [adminTab, setAdminTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [selectedVan, setSelectedVan] = useState<Van | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);
  const [vans, setVans] = useState<Van[]>(mockVans);
  const [drivers, setDrivers] = useState<Driver[]>(mockDrivers);
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  
  // Baggage System State
  const [baggageItems, setBaggageItems] = useState<BaggageItem[]>([]);
  const [showBaggageRegistration, setShowBaggageRegistration] = useState(false);
  const [currentBookingForBaggage, setCurrentBookingForBaggage] = useState<string | null>(null);
  
  // Rating System State
  const [ratings, setRatings] = useState<DriverRating[]>([]);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [bookingToRate, setBookingToRate] = useState<Booking | null>(null);

  const handleLogin = (role: "user" | "admin" | "driver", email: string) => {
    setUserRole(role);
    setUserEmail(email);
    setIsLoggedIn(true);
    toast(`Welcome back!`, {
      description: `Logged in as ${role}`,
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
    setUserRole("user");
    toast("Logged out successfully");
  };

  const handleFilterToggle = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const handleBook = (van: Van) => {
    setSelectedVan(van);
    setIsBookingModalOpen(true);
  };

  const handleConfirmBooking = (bookingData: any) => {
    const bookingId = `BK${Date.now()}`;
    const formattedDate = bookingData.date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    
    const newBooking: Booking = {
      id: bookingId,
      vanName: selectedVan!.name,
      route: selectedVan!.route,
      date: formattedDate,
      seats: bookingData.seats,
      totalPrice: bookingData.totalPrice,
      status: "confirmed",
      driverName: selectedVan!.driver.name,
      driverPhone: selectedVan!.driver.phone || "+63 917 XXX XXXX",
      pickupPoint: bookingData.pickupPoint,
    };
    
    setBookings([newBooking, ...bookings]);
    
    // Prepare confirmation data
    const confirmationData = {
      id: bookingId,
      vanName: selectedVan!.name,
      vanImage: selectedVan!.imageUrl,
      plateNumber: selectedVan!.plateNumber || "N/A",
      route: selectedVan!.route,
      date: formattedDate,
      time: bookingData.time,
      seats: bookingData.seats,
      totalPrice: bookingData.totalPrice,
      pickupPoint: bookingData.pickupPoint,
      driverName: selectedVan!.driver.name,
      driverPhone: selectedVan!.driver.phone || "+63 917 XXX XXXX",
      driverPhoto: selectedVan!.driver.photo,
      driverRating: selectedVan!.driver.rating,
      paymentMethod: "Pay to Driver",
    };
    
    setConfirmedBooking(confirmationData);
    setIsConfirmationOpen(true);
  };

  const handleContactDriver = (booking: Booking) => {
    toast(`Calling ${booking.driverName}`, {
      description: booking.driverPhone,
    });
  };

  const handleViewBookings = () => {
    setActiveTab("bookings");
    setIsConfirmationOpen(false);
  };

  const handleHireDriver = (driver: Driver) => {
    toast(`Contact ${driver.name}`, {
      description: `Call ${driver.phoneNumber} to discuss your requirements.`,
    });
  };

  const handleViewDetails = (van: Van) => {
    setSelectedVan(van);
    toast(`Viewing ${van.name}`, {
      description: van.route,
    });
  };

  // Baggage Handlers
  const handleManageBaggage = (bookingId: string) => {
    setCurrentBookingForBaggage(bookingId);
    setShowBaggageRegistration(true);
    setActiveTab("baggage");
  };

  const handleTrackBaggage = (bookingId: string) => {
    setCurrentBookingForBaggage(bookingId);
    setActiveTab("baggage");
  };

  const handleAddBaggage = (items: BaggageItem[]) => {
    setBaggageItems([...baggageItems, ...items]);
    setShowBaggageRegistration(false);
    toast.success("Baggage registered successfully");
  };

  const handleReportBaggageIssue = (itemId: string, issue: { description: string; photos?: string[] }) => {
    toast.success("Issue reported", {
      description: "We'll investigate and get back to you soon.",
    });
  };

  const handleBaggageCheckIn = (itemId: string) => {
    setBaggageItems(
      baggageItems.map((item) =>
        item.id === itemId ? { ...item, status: "checked-in" as const } : item
      )
    );
  };

  const handleBaggageMarkInTransit = (itemId: string) => {
    setBaggageItems(
      baggageItems.map((item) =>
        item.id === itemId ? { ...item, status: "in-transit" as const } : item
      )
    );
  };

  const handleBaggageMarkDelivered = (itemId: string) => {
    setBaggageItems(
      baggageItems.map((item) =>
        item.id === itemId ? { ...item, status: "delivered" as const } : item
      )
    );
  };

  // Rating Handlers
  const handleRateDriver = (booking: Booking) => {
    setBookingToRate(booking);
    setShowRatingModal(true);
  };

  const handleSubmitRating = (rating: DriverRating) => {
    setRatings([...ratings, rating]);
    setBookings(
      bookings.map((b) =>
        b.id === rating.bookingId ? { ...b, rated: true } : b
      )
    );
    setShowRatingModal(false);
    setBookingToRate(null);
  };

  const filteredVans = vans.filter((van) => {
    const matchesSearch =
      van.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      van.route.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilters =
      activeFilters.length === 0 ||
      activeFilters.some((filter) => van.amenities.includes(filter));
    return matchesSearch && matchesFilters;
  });

  // User View
  const UserView = () => (
    <div className="flex-1 overflow-auto pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {activeTab === "home" && (
          <>
            <div className="space-y-4">
              <div>
                <h1>Find Your Van</h1>
                <p className="text-muted-foreground mt-1">
                  Book comfortable vans across Puerto Princesa and Palawan
                </p>
              </div>
              <SearchFilters
                onSearchChange={setSearchQuery}
                activeFilters={activeFilters}
                onFilterToggle={handleFilterToggle}
              />
              <div className="flex gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="gap-2"
                >
                  <Grid className="h-4 w-4" />
                  Grid
                </Button>
                <Button
                  variant={viewMode === "map" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("map")}
                  className="gap-2"
                >
                  <Map className="h-4 w-4" />
                  Map
                </Button>
              </div>
            </div>

            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVans.map((van) => (
                  <VanCard
                    key={van.id}
                    van={van}
                    onBook={handleBook}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-muted rounded-lg h-[600px] flex items-center justify-center">
                <div className="text-center space-y-2">
                  <Map className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">Map view coming soon</p>
                  <p className="text-sm text-muted-foreground">
                    Interactive map with van locations and routes
                  </p>
                </div>
              </div>
            )}

            <div className="pt-8">
              <h2 className="mb-4">Available Drivers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {drivers.slice(0, 4).map((driver) => (
                  <DriverProfileCard
                    key={driver.id}
                    driver={driver}
                    onContact={handleContactDriver}
                    onHire={handleHireDriver}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "search" && (
          <>
            <h2>Search & Explore</h2>
            <SearchFilters
              onSearchChange={setSearchQuery}
              activeFilters={activeFilters}
              onFilterToggle={handleFilterToggle}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVans.map((van) => (
                <VanCard
                  key={van.id}
                  van={van}
                  onBook={handleBook}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </>
        )}

        {activeTab === "bookings" && (
          <>
            <div className="flex items-center gap-4 mb-6">
              <Button
                variant="outline"
                onClick={() => setActiveTab("home")}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Homepage
              </Button>
            </div>
            <h2>My Bookings</h2>
            <BookingHistory
              bookings={bookings}
              onContactDriver={handleContactDriver}
              onRateDriver={handleRateDriver}
              onManageBaggage={handleManageBaggage}
              onTrackBaggage={handleTrackBaggage}
            />
          </>
        )}

        {activeTab === "profile" && (
          <div className="max-w-2xl">
            <h2 className="mb-6">My Profile</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center">
                  <UserCircle2 className="h-12 w-12 text-white" />
                </div>
                <div>
                  <h3>{userEmail.split("@")[0]}</h3>
                  <p className="text-sm text-muted-foreground">{userEmail}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Total Bookings</p>
                  <p className="text-2xl">{bookings.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Completed Trips</p>
                  <p className="text-2xl">
                    {bookings.filter((b) => b.status === "completed").length}
                  </p>
                </div>
              </div>
              <Button
                variant="destructive"
                className="w-full gap-2"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        )}

        {activeTab === "baggage" && (
          <div className="max-w-2xl">
            <h2 className="mb-6">Baggage Management</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center">
                  <Package className="h-12 w-12 text-white" />
                </div>
                <div>
                  <h3>Booking ID: {currentBookingForBaggage}</h3>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Total Baggage Items</p>
                  <p className="text-2xl">{baggageItems.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Checked-in Items</p>
                  <p className="text-2xl">
                    {baggageItems.filter((b) => b.status === "checked-in").length}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => setShowBaggageRegistration(true)}
              >
                <Package className="h-4 w-4" />
                Register Baggage
              </Button>
              {showBaggageRegistration && (
                <BaggageRegistration
                  bookingId={currentBookingForBaggage || ""}
                  onAddBaggage={handleAddBaggage}
                />
              )}
              <BaggageTracking
                items={baggageItems.filter(item => item.bookingId === currentBookingForBaggage)}
                onReportIssue={handleReportBaggageIssue}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Admin View
  const AdminView = () => (
    <div className="flex h-full">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 border-r border-border bg-white flex-col">
        <div className="p-6 space-y-1">
          <h3>Admin Panel</h3>
          <p className="text-sm text-muted-foreground">VanEase Management</p>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {[
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "vans", label: "Manage Vans", icon: Car },
            { id: "drivers", label: "Manage Drivers", icon: Users },
            { id: "bookings", label: "Bookings", icon: Calendar },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setAdminTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  adminTab === item.id
                    ? "bg-primary text-white"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Tabs */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="lg:hidden border-b border-border bg-white">
          <Tabs value={adminTab} onValueChange={setAdminTab} className="w-full">
            <TabsList className="w-full justify-start h-auto p-1 bg-transparent border-b rounded-none">
              <TabsTrigger value="dashboard" className="gap-2">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="vans" className="gap-2">
                <Car className="h-4 w-4" />
                <span className="hidden sm:inline">Vans</span>
              </TabsTrigger>
              <TabsTrigger value="drivers" className="gap-2">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Drivers</span>
              </TabsTrigger>
              <TabsTrigger value="bookings" className="gap-2">
                <Calendar className="h-4 w-4" />
                <span className="hidden sm:inline">Bookings</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 py-6">
            {adminTab === "dashboard" && <AdminDashboard />}
            {adminTab === "vans" && (
              <ManageVans
                vans={vans}
                onAddVan={(van) => {
                  const newVan: Van = {
                    ...van,
                    id: Date.now().toString(),
                    rating: 4.5,
                    reviews: 0,
                    imageUrl: mockVans[0].imageUrl,
                    amenities: ["Air-conditioned"],
                    driver: { name: "TBA", rating: 4.5 },
                  } as Van;
                  setVans([...vans, newVan]);
                  toast("Van added successfully");
                }}
                onEditVan={(van) => {
                  toast(`Editing ${van.name}`);
                }}
                onDeleteVan={(vanId) => {
                  setVans(vans.filter((v) => v.id !== vanId));
                  toast("Van deleted successfully");
                }}
              />
            )}
            {adminTab === "drivers" && (
              <ManageDrivers
                drivers={drivers}
                onAddDriver={(driver) => {
                  toast("Driver added successfully");
                }}
                onEditDriver={(driver) => {
                  toast(`Editing ${driver.name}`);
                }}
                onDeleteDriver={(driverId) => {
                  setDrivers(drivers.filter((d) => d.id !== driverId));
                  toast("Driver removed successfully");
                }}
              />
            )}
            {adminTab === "bookings" && (
              <AdminBookings
                bookings={bookings}
                onApproveBooking={(id) => {
                  setBookings(
                    bookings.map((b) =>
                      b.id === id ? { ...b, status: "completed" as const } : b
                    )
                  );
                  toast("Booking approved");
                }}
                onCancelBooking={(id) => {
                  setBookings(
                    bookings.map((b) =>
                      b.id === id ? { ...b, status: "cancelled" as const } : b
                    )
                  );
                  toast("Booking cancelled");
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // Driver View
  const DriverView = () => (
    <div className="flex h-full">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 border-r border-border bg-white flex-col">
        <div className="p-6 space-y-1">
          <h3>Driver Panel</h3>
          <p className="text-sm text-muted-foreground">VanEase Management</p>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {[
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "bookings", label: "Bookings", icon: Calendar },
            { id: "payments", label: "Payments", icon: DollarSign },
            { id: "profile", label: "Profile", icon: UserCircle2 },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setAdminTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  adminTab === item.id
                    ? "bg-primary text-white"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Tabs */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="lg:hidden border-b border-border bg-white">
          <Tabs value={adminTab} onValueChange={setAdminTab} className="w-full">
            <TabsList className="w-full justify-start h-auto p-1 bg-transparent border-b rounded-none">
              <TabsTrigger value="dashboard" className="gap-2">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="bookings" className="gap-2">
                <Calendar className="h-4 w-4" />
                <span className="hidden sm:inline">Bookings</span>
              </TabsTrigger>
              <TabsTrigger value="payments" className="gap-2">
                <DollarSign className="h-4 w-4" />
                <span className="hidden sm:inline">Payments</span>
              </TabsTrigger>
              <TabsTrigger value="profile" className="gap-2">
                <UserCircle2 className="h-4 w-4" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 py-6">
            {adminTab === "dashboard" && (
              <DriverDashboard
                driverData={{
                  name: "Mang Rico Santos",
                  email: userEmail,
                  phone: "+63 917 123 4567",
                  photo: "https://images.unsplash.com/photo-1626712211690-8de4fe30177c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGRyaXZlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTczMjI0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
                  licenseNumber: "N01-23-456789",
                  rating: 4.9,
                  totalTrips: 1240,
                  totalEarnings: 279500,
                  pendingBalance: 2700,
                  currentRoute: "Puerto Princesa → El Nido via Taytay",
                  vanPlateNumber: "ABC 1234",
                }}
              />
            )}
            {adminTab === "bookings" && <DriverBookings />}
            {adminTab === "payments" && <DriverPayments />}
            {adminTab === "profile" && (
              <DriverProfile
                driverData={{
                  name: "Mang Rico Santos",
                  email: userEmail,
                  phone: "+63 917 123 4567",
                  photo: "https://images.unsplash.com/photo-1626712211690-8de4fe30177c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGRyaXZlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTczMjI0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
                  licenseNumber: "N01-23-456789",
                  rating: 4.9,
                  totalTrips: 1240,
                  address: "Barangay San Pedro, Puerto Princesa City",
                  dateJoined: "January 15, 2020",
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (!isLoggedIn) {
    return (
      <>
        <LoginForm onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <TopNav onMenuClick={() => {}} userRole={userRole} />

      {/* User Info Bar */}
      <div className="bg-muted/50 border-b border-border px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Logged in as:</span>
          <span className="text-sm">{userEmail}</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
            {userRole}
          </span>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleLogout}
          className="gap-2"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>

      {userRole === "user" ? UserView() : userRole === "admin" ? AdminView() : DriverView()}

      {userRole === "user" && (
        <BottomNavMobile activeTab={activeTab} onTabChange={setActiveTab} />
      )}

      <BookingModal
        open={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        van={selectedVan}
        onConfirm={handleConfirmBooking}
      />

      <BookingConfirmation
        open={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
        booking={confirmedBooking}
        onViewBookings={handleViewBookings}
      />

      <RatingModal
        open={showRatingModal}
        onClose={() => setShowRatingModal(false)}
        booking={bookingToRate}
        onSubmit={handleSubmitRating}
      />

      <Toaster />
    </div>
  );
}