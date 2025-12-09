import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Star, ThumbsUp, Meh, ThumbsDown, Send } from "lucide-react";
import { toast } from "sonner@2.0.3";

export interface DriverRating {
  id: string;
  bookingId: string;
  driverId: string;
  driverName: string;
  rating: number;
  feedback?: string;
  categories: {
    professionalism: number;
    safety: number;
    cleanliness: number;
    communication: number;
  };
  timestamp: Date;
  reportedIssue?: {
    severity: "low" | "medium" | "high";
    description: string;
  };
}

interface RatingModalProps {
  open: boolean;
  onClose: () => void;
  booking: {
    id: string;
    driverName: string;
    driverPhoto?: string;
    route: string;
  } | null;
  onSubmitRating: (rating: DriverRating) => void;
}

export function RatingModal({ open, onClose, booking, onSubmitRating }: RatingModalProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [categories, setCategories] = useState({
    professionalism: 0,
    safety: 0,
    cleanliness: 0,
    communication: 0,
  });
  const [showReport, setShowReport] = useState(false);
  const [reportSeverity, setReportSeverity] = useState<"low" | "medium" | "high">("medium");
  const [reportDescription, setReportDescription] = useState("");

  const resetForm = () => {
    setRating(0);
    setHoveredRating(0);
    setFeedback("");
    setCategories({
      professionalism: 0,
      safety: 0,
      cleanliness: 0,
      communication: 0,
    });
    setShowReport(false);
    setReportDescription("");
  };

  const handleSubmit = () => {
    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    if (!booking) return;

    const newRating: DriverRating = {
      id: `RATE${Date.now()}`,
      bookingId: booking.id,
      driverId: `DRIVER${booking.driverName}`,
      driverName: booking.driverName,
      rating,
      feedback: feedback.trim() || undefined,
      categories,
      timestamp: new Date(),
      reportedIssue: showReport
        ? {
            severity: reportSeverity,
            description: reportDescription,
          }
        : undefined,
    };

    onSubmitRating(newRating);
    toast.success("Thank you for your feedback!");
    resetForm();
    onClose();
  };

  const getRatingLabel = (stars: number) => {
    switch (stars) {
      case 1:
        return "Poor";
      case 2:
        return "Fair";
      case 3:
        return "Good";
      case 4:
        return "Very Good";
      case 5:
        return "Excellent";
      default:
        return "Select Rating";
    }
  };

  const getRatingEmoji = (stars: number) => {
    switch (stars) {
      case 1:
        return <ThumbsDown className="h-8 w-8 text-red-500" />;
      case 2:
        return <Meh className="h-8 w-8 text-orange-500" />;
      case 3:
        return <Meh className="h-8 w-8 text-yellow-500" />;
      case 4:
        return <ThumbsUp className="h-8 w-8 text-blue-500" />;
      case 5:
        return <ThumbsUp className="h-8 w-8 text-green-500" />;
      default:
        return null;
    }
  };

  const CategoryRating = ({
    label,
    value,
    onChange,
  }: {
    label: string;
    value: number;
    onChange: (val: number) => void;
  }) => (
    <div className="space-y-2">
      <Label className="text-sm">{label}</Label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={`h-5 w-5 ${
                star <= value ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  if (!booking) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Rate Your Experience</DialogTitle>
          <DialogDescription>
            Help us improve by sharing your feedback about {booking.driverName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Driver Info */}
          <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
              {booking.driverPhoto ? (
                <img src={booking.driverPhoto} alt={booking.driverName} className="h-full w-full object-cover" />
              ) : (
                <span className="text-xl">{booking.driverName.charAt(0)}</span>
              )}
            </div>
            <div>
              <p>{booking.driverName}</p>
              <p className="text-sm text-muted-foreground">{booking.route}</p>
            </div>
          </div>

          {/* Overall Rating */}
          <div className="space-y-3">
            <Label>Overall Rating</Label>
            <div className="flex items-center justify-center gap-2 py-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-10 w-10 ${
                      star <= (hoveredRating || rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground/30"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center justify-center gap-3">
              {getRatingEmoji(rating)}
              <p className="text-center">{getRatingLabel(rating)}</p>
            </div>
          </div>

          {/* Category Ratings */}
          {rating > 0 && (
            <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
              <Label>Rate specific aspects (optional)</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CategoryRating
                  label="Professionalism"
                  value={categories.professionalism}
                  onChange={(val) => setCategories({ ...categories, professionalism: val })}
                />
                <CategoryRating
                  label="Safety"
                  value={categories.safety}
                  onChange={(val) => setCategories({ ...categories, safety: val })}
                />
                <CategoryRating
                  label="Van Cleanliness"
                  value={categories.cleanliness}
                  onChange={(val) => setCategories({ ...categories, cleanliness: val })}
                />
                <CategoryRating
                  label="Communication"
                  value={categories.communication}
                  onChange={(val) => setCategories({ ...categories, communication: val })}
                />
              </div>
            </div>
          )}

          {/* Written Feedback */}
          {rating > 0 && (
            <div className="space-y-2">
              <Label htmlFor="feedback">Share your experience (optional)</Label>
              <Textarea
                id="feedback"
                placeholder="Tell us about your trip..."
                rows={4}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </div>
          )}

          {/* Report Issues */}
          {rating > 0 && rating <= 2 && (
            <div className="space-y-3 p-4 border-2 border-destructive/20 rounded-lg bg-destructive/5">
              <div className="flex items-center justify-between">
                <Label>Report a serious issue?</Label>
                <Button
                  variant={showReport ? "destructive" : "outline"}
                  size="sm"
                  onClick={() => setShowReport(!showReport)}
                >
                  {showReport ? "Cancel Report" : "Report Issue"}
                </Button>
              </div>

              {showReport && (
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label>Issue Severity</Label>
                    <div className="flex gap-2">
                      {(["low", "medium", "high"] as const).map((severity) => (
                        <Button
                          key={severity}
                          variant={reportSeverity === severity ? "default" : "outline"}
                          size="sm"
                          onClick={() => setReportSeverity(severity)}
                          className="flex-1"
                        >
                          {severity.charAt(0).toUpperCase() + severity.slice(1)}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reportDescription">Describe the issue *</Label>
                    <Textarea
                      id="reportDescription"
                      placeholder="Please provide details about the safety or behavioral concern..."
                      rows={3}
                      value={reportDescription}
                      onChange={(e) => setReportDescription(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-2 pt-4">
            <Button variant="outline" className="flex-1" onClick={onClose}>
              Skip for Now
            </Button>
            <Button className="flex-1 gap-2" onClick={handleSubmit} disabled={rating === 0}>
              <Send className="h-4 w-4" />
              Submit Rating
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
