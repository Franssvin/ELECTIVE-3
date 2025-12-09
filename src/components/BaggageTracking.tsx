import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import {
  Package,
  QrCode,
  CheckCircle2,
  Clock,
  Truck,
  AlertTriangle,
  Search,
  FileText,
  Camera,
} from "lucide-react";
import { BaggageItem } from "./BaggageRegistration";
import { toast } from "sonner@2.0.3";

interface BaggageTrackingProps {
  items: BaggageItem[];
  onReportIssue?: (itemId: string, issue: { description: string; photos?: string[] }) => void;
}

export function BaggageTracking({ items, onReportIssue }: BaggageTrackingProps) {
  const [searchQR, setSearchQR] = useState("");
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<BaggageItem | null>(null);
  const [issueDescription, setIssueDescription] = useState("");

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

  const getStatusIcon = (status: BaggageItem["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "checked-in":
        return <CheckCircle2 className="h-4 w-4" />;
      case "in-transit":
        return <Truck className="h-4 w-4" />;
      case "delivered":
        return <CheckCircle2 className="h-4 w-4" />;
    }
  };

  const getStatusLabel = (status: BaggageItem["status"]) => {
    switch (status) {
      case "pending":
        return "Pending Check-in";
      case "checked-in":
        return "Checked In";
      case "in-transit":
        return "In Transit";
      case "delivered":
        return "Delivered";
    }
  };

  const filteredItems = items.filter(
    (item) =>
      searchQR === "" ||
      item.qrCode.toLowerCase().includes(searchQR.toLowerCase()) ||
      item.itemName.toLowerCase().includes(searchQR.toLowerCase())
  );

  const handleReportIssue = (item: BaggageItem) => {
    setSelectedItem(item);
    setReportDialogOpen(true);
  };

  const handleSubmitIssue = () => {
    if (!selectedItem || !issueDescription.trim()) {
      toast.error("Please provide issue description");
      return;
    }

    onReportIssue?.(selectedItem.id, { description: issueDescription });
    toast.success("Issue reported successfully");
    setReportDialogOpen(false);
    setIssueDescription("");
    setSelectedItem(null);
  };

  const getStatusTimeline = (status: BaggageItem["status"]) => {
    const statuses = ["pending", "checked-in", "in-transit", "delivered"];
    const currentIndex = statuses.indexOf(status);

    return statuses.map((s, index) => ({
      status: s as BaggageItem["status"],
      completed: index <= currentIndex,
    }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Track Your Baggage
          </CardTitle>
          <CardDescription>Monitor your items in real-time throughout your journey</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1 space-y-2">
              <Label htmlFor="qrSearch">Search by QR Code or Item Name</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="qrSearch"
                  placeholder="Enter QR code or item name..."
                  value={searchQR}
                  onChange={(e) => setSearchQR(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline" className="mt-auto gap-2">
              <QrCode className="h-4 w-4" />
              Scan QR
            </Button>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No baggage items found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredItems.map((item) => (
                <Card key={item.id} className="border-2">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Package className="h-5 w-5 text-muted-foreground" />
                          <span>{item.itemName}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <QrCode className="h-3 w-3" />
                          <code className="text-xs">{item.qrCode}</code>
                        </div>
                      </div>
                      <Badge className={getStatusColor(item.status)}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(item.status)}
                          {getStatusLabel(item.status)}
                        </span>
                      </Badge>
                    </div>

                    {/* Status Timeline */}
                    <div className="relative">
                      <div className="flex justify-between items-center">
                        {getStatusTimeline(item.status).map((step, index) => (
                          <div key={step.status} className="flex flex-col items-center flex-1 relative">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                                step.completed
                                  ? "bg-primary border-primary text-white"
                                  : "bg-muted border-muted-foreground/30 text-muted-foreground"
                              }`}
                            >
                              {getStatusIcon(step.status)}
                            </div>
                            <p className="text-xs mt-2 text-center">
                              {getStatusLabel(step.status).split(" ").join("\n")}
                            </p>
                            {index < 3 && (
                              <div
                                className={`absolute top-4 left-1/2 w-full h-0.5 ${
                                  step.completed ? "bg-primary" : "bg-muted-foreground/30"
                                }`}
                                style={{ zIndex: -1 }}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-2 text-destructive"
                        onClick={() => handleReportIssue(item)}
                      >
                        <AlertTriangle className="h-4 w-4" />
                        Report Issue
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <FileText className="h-4 w-4" />
                        Receipt
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Report Issue Dialog */}
      <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Report Baggage Issue
            </DialogTitle>
            <DialogDescription>
              {selectedItem && `Report an issue with: ${selectedItem.itemName}`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="issueDescription">Describe the Issue *</Label>
              <Textarea
                id="issueDescription"
                placeholder="Please describe what happened with your baggage..."
                rows={4}
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
              />
            </div>
            <Button variant="outline" className="w-full gap-2">
              <Camera className="h-4 w-4" />
              Add Photos
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setReportDialogOpen(false)}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={handleSubmitIssue}>
                Submit Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
