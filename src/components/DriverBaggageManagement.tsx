import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Package,
  QrCode,
  CheckCircle2,
  User,
  Phone,
  Search,
  Scan,
  AlertCircle,
} from "lucide-react";
import { BaggageItem } from "./BaggageRegistration";
import { toast } from "sonner@2.0.3";

interface DriverBaggageManagementProps {
  baggageItems: (BaggageItem & { passengerName: string; passengerPhone: string })[];
  onCheckIn: (itemId: string) => void;
  onMarkInTransit: (itemId: string) => void;
  onMarkDelivered: (itemId: string) => void;
}

export function DriverBaggageManagement({
  baggageItems,
  onCheckIn,
  onMarkInTransit,
  onMarkDelivered,
}: DriverBaggageManagementProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState("pending");

  const filteredItems = baggageItems.filter(
    (item) =>
      (item.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.qrCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.passengerName.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedTab === "all" || item.status === selectedTab)
  );

  const getStatusColor = (status: BaggageItem["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "checked-in":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "in-transit":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      case "delivered":
        return "bg-green-500/10 text-green-600 border-green-500/20";
    }
  };

  const handleStatusUpdate = (itemId: string, currentStatus: BaggageItem["status"]) => {
    switch (currentStatus) {
      case "pending":
        onCheckIn(itemId);
        toast.success("Item checked in");
        break;
      case "checked-in":
        onMarkInTransit(itemId);
        toast.success("Item marked as in transit");
        break;
      case "in-transit":
        onMarkDelivered(itemId);
        toast.success("Item delivered");
        break;
    }
  };

  const getNextAction = (status: BaggageItem["status"]) => {
    switch (status) {
      case "pending":
        return "Check In";
      case "checked-in":
        return "Start Transit";
      case "in-transit":
        return "Mark Delivered";
      case "delivered":
        return "Completed";
    }
  };

  const statusCounts = {
    pending: baggageItems.filter((item) => item.status === "pending").length,
    "checked-in": baggageItems.filter((item) => item.status === "checked-in").length,
    "in-transit": baggageItems.filter((item) => item.status === "in-transit").length,
    delivered: baggageItems.filter((item) => item.status === "delivered").length,
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Baggage Management Dashboard
          </CardTitle>
          <CardDescription>Manage passenger baggage throughout the journey</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl text-yellow-600">{statusCounts.pending}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl text-blue-600">{statusCounts["checked-in"]}</p>
                <p className="text-sm text-muted-foreground">Checked In</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl text-purple-600">{statusCounts["in-transit"]}</p>
                <p className="text-sm text-muted-foreground">In Transit</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl text-green-600">{statusCounts.delivered}</p>
                <p className="text-sm text-muted-foreground">Delivered</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by item, QR code, or passenger..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button className="gap-2">
              <Scan className="h-4 w-4" />
              Scan QR
            </Button>
          </div>

          {/* Tabs */}
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="checked-in">Checked In</TabsTrigger>
              <TabsTrigger value="in-transit">In Transit</TabsTrigger>
              <TabsTrigger value="delivered">Delivered</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedTab} className="space-y-4 mt-4">
              {filteredItems.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No baggage items found</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredItems.map((item) => (
                    <Card key={item.id} className="border-2">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <Package className="h-4 w-4 text-muted-foreground" />
                              <span>{item.itemName}</span>
                              <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <User className="h-3 w-3" />
                                <span>{item.passengerName}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="h-3 w-3" />
                                <span>{item.passengerPhone}</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 text-sm">
                              <QrCode className="h-3 w-3 text-muted-foreground" />
                              <code className="text-xs bg-muted px-2 py-1 rounded">{item.qrCode}</code>
                            </div>

                            <div className="text-sm text-muted-foreground">
                              Category: {item.category} • Quantity: {item.quantity}
                              {item.estimatedValue && ` • Value: ₱${item.estimatedValue.toLocaleString()}`}
                            </div>

                            {item.description && (
                              <p className="text-sm text-muted-foreground italic">Note: {item.description}</p>
                            )}
                          </div>

                          <div className="flex flex-col gap-2">
                            {item.status !== "delivered" && (
                              <Button
                                size="sm"
                                onClick={() => handleStatusUpdate(item.id, item.status)}
                                className="whitespace-nowrap"
                              >
                                <CheckCircle2 className="h-4 w-4 mr-1" />
                                {getNextAction(item.status)}
                              </Button>
                            )}
                            {item.status === "delivered" && (
                              <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Completed
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Quick Actions */}
          <Card className="bg-blue-500/5 border-blue-500/20">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm">
                    <strong>Quick Tips:</strong>
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Scan QR codes to quickly check in baggage items</li>
                    <li>• Verify passenger identity before releasing items</li>
                    <li>• Update status promptly for accurate tracking</li>
                    <li>• Contact passengers for any baggage concerns</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
