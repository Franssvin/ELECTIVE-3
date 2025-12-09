import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Calendar,
  MapPin,
  Download,
  CreditCard,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface Payment {
  id: string;
  date: string;
  route: string;
  distance: string;
  passengers: number;
  amount: number;
  status: "completed" | "pending";
}

const mockPayments: Payment[] = [
  {
    id: "PAY001",
    date: "Oct 19, 2025",
    route: "Puerto Princesa → El Nido",
    distance: "235 km",
    passengers: 8,
    amount: 3600,
    status: "completed",
  },
  {
    id: "PAY002",
    date: "Oct 18, 2025",
    route: "Puerto Princesa → El Nido",
    distance: "235 km",
    passengers: 10,
    amount: 4500,
    status: "completed",
  },
  {
    id: "PAY003",
    date: "Oct 17, 2025",
    route: "Puerto Princesa → El Nido",
    distance: "235 km",
    passengers: 12,
    amount: 5400,
    status: "completed",
  },
  {
    id: "PAY004",
    date: "Oct 16, 2025",
    route: "Puerto Princesa → El Nido",
    distance: "235 km",
    passengers: 7,
    amount: 3150,
    status: "completed",
  },
  {
    id: "PAY005",
    date: "Oct 15, 2025",
    route: "Puerto Princesa → El Nido",
    distance: "235 km",
    passengers: 9,
    amount: 4050,
    status: "completed",
  },
];

const mockPendingPayments: Payment[] = [
  {
    id: "PAY006",
    date: "Oct 22, 2025",
    route: "Puerto Princesa → El Nido",
    distance: "235 km",
    passengers: 6,
    amount: 2700,
    status: "pending",
  },
];

export function DriverPayments() {
  const totalEarnings = mockPayments.reduce((sum, p) => sum + p.amount, 0);
  const pendingBalance = mockPendingPayments.reduce((sum, p) => sum + p.amount, 0);
  const thisMonthEarnings = mockPayments.slice(0, 3).reduce((sum, p) => sum + p.amount, 0);
  const lastMonthEarnings = 18500;
  const growthPercentage = ((thisMonthEarnings - lastMonthEarnings) / lastMonthEarnings * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Payments & Earnings</h1>
          <p className="text-muted-foreground">Track your income and transaction history</p>
        </div>
        <Button className="bg-primary">
          <Download className="h-4 w-4 mr-2" />
          Download Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Earnings</p>
                <p className="text-3xl mt-1">₱{totalEarnings.toLocaleString()}</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <ArrowUpRight className="h-4 w-4 text-green-600" />
              <span className="text-green-600">{growthPercentage}%</span>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Pending Balance</p>
                <p className="text-3xl mt-1">₱{pendingBalance.toLocaleString()}</p>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <CreditCard className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {mockPendingPayments.length} pending {mockPendingPayments.length === 1 ? 'transaction' : 'transactions'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-3xl mt-1">₱{thisMonthEarnings.toLocaleString()}</p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {mockPayments.slice(0, 3).length} completed trips
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Earnings by Route */}
      <Card>
        <CardHeader>
          <CardTitle>Earnings by Route</CardTitle>
          <CardDescription>Your income breakdown by destination</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { route: "Puerto Princesa → El Nido", trips: 24, earnings: 108000, distance: "235 km" },
              { route: "Puerto Princesa → Port Barton", trips: 18, earnings: 54000, distance: "150 km" },
              { route: "Puerto Princesa → Sabang", trips: 32, earnings: 80000, distance: "80 km" },
              { route: "Puerto Princesa → Honda Bay", trips: 15, earnings: 37500, distance: "35 km" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3 flex-1">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.route}</p>
                    <p className="text-sm text-muted-foreground">{item.distance} • {item.trips} trips</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-green-600">₱{item.earnings.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Total earned</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>Recent transactions and earnings</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="completed" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="completed">
                Completed ({mockPayments.length})
              </TabsTrigger>
              <TabsTrigger value="pending">
                Pending ({mockPendingPayments.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="completed" className="space-y-3">
              {mockPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-green-50 p-2 rounded-lg">
                      <DollarSign className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">{payment.route}</p>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {payment.date}
                        </span>
                        <span>{payment.distance}</span>
                        <span>{payment.passengers} passengers</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-green-600">₱{payment.amount.toLocaleString()}</p>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                      Paid
                    </Badge>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="pending" className="space-y-3">
              {mockPendingPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-yellow-50 p-2 rounded-lg">
                      <DollarSign className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="font-medium">{payment.route}</p>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {payment.date}
                        </span>
                        <span>{payment.distance}</span>
                        <span>{payment.passengers} passengers</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-yellow-600">₱{payment.amount.toLocaleString()}</p>
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 text-xs">
                      Pending
                    </Badge>
                  </div>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
