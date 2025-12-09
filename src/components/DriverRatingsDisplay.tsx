import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Star, TrendingUp, Award, MessageSquare, AlertCircle } from "lucide-react";
import { DriverRating } from "./RatingModal";

interface DriverRatingsDisplayProps {
  driverName: string;
  ratings: DriverRating[];
  totalTrips: number;
}

export function DriverRatingsDisplay({ driverName, ratings, totalTrips }: DriverRatingsDisplayProps) {
  const averageRating = ratings.length > 0 
    ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length 
    : 0;

  const ratingDistribution = {
    5: ratings.filter(r => r.rating === 5).length,
    4: ratings.filter(r => r.rating === 4).length,
    3: ratings.filter(r => r.rating === 3).length,
    2: ratings.filter(r => r.rating === 2).length,
    1: ratings.filter(r => r.rating === 1).length,
  };

  const categoryAverages = {
    professionalism: ratings.length > 0
      ? ratings.reduce((sum, r) => sum + (r.categories.professionalism || 0), 0) / ratings.length
      : 0,
    safety: ratings.length > 0
      ? ratings.reduce((sum, r) => sum + (r.categories.safety || 0), 0) / ratings.length
      : 0,
    cleanliness: ratings.length > 0
      ? ratings.reduce((sum, r) => sum + (r.categories.cleanliness || 0), 0) / ratings.length
      : 0,
    communication: ratings.length > 0
      ? ratings.reduce((sum, r) => sum + (r.categories.communication || 0), 0) / ratings.length
      : 0,
  };

  const recentReviews = ratings
    .filter(r => r.feedback)
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 5);

  const badges = [];
  if (averageRating >= 4.8) badges.push({ label: "Top Rated", color: "bg-yellow-500" });
  if (totalTrips >= 1000) badges.push({ label: "Experienced", color: "bg-blue-500" });
  if (ratings.filter(r => r.rating === 5).length >= ratings.length * 0.7) {
    badges.push({ label: "Highly Rated", color: "bg-green-500" });
  }
  if (categoryAverages.safety >= 4.5) badges.push({ label: "Safe Driver", color: "bg-teal-500" });

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Driver Ratings & Reviews
          </CardTitle>
          <CardDescription>{driverName}'s performance metrics</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Main Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Star className="h-8 w-8 fill-yellow-400 text-yellow-400" />
                <span className="text-4xl">{averageRating.toFixed(1)}</span>
              </div>
              <p className="text-muted-foreground">Average Rating</p>
              <p className="text-sm text-muted-foreground">{ratings.length} reviews</p>
            </div>

            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" />
                <span className="text-4xl">{totalTrips}</span>
              </div>
              <p className="text-muted-foreground">Total Trips</p>
              <p className="text-sm text-muted-foreground">Completed successfully</p>
            </div>

            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Award className="h-6 w-6 text-orange-500" />
                <span className="text-4xl">{badges.length}</span>
              </div>
              <p className="text-muted-foreground">Achievements</p>
              <p className="text-sm text-muted-foreground">Service badges earned</p>
            </div>
          </div>

          {/* Service Badges */}
          {badges.length > 0 && (
            <div className="flex flex-wrap gap-2 justify-center">
              {badges.map((badge, index) => (
                <Badge key={index} className={`${badge.color} text-white`}>
                  <Award className="h-3 w-3 mr-1" />
                  {badge.label}
                </Badge>
              ))}
            </div>
          )}

          {/* Rating Distribution */}
          <div className="space-y-3">
            <h4 className="text-sm">Rating Distribution</h4>
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm">{stars}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                </div>
                <Progress value={(ratingDistribution[stars as keyof typeof ratingDistribution] / ratings.length) * 100 || 0} className="flex-1" />
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {ratingDistribution[stars as keyof typeof ratingDistribution]}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Category Ratings */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Categories</CardTitle>
          <CardDescription>Detailed ratings across different aspects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(categoryAverages).map(([category, avg]) => (
              <div key={category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm capitalize">{category}</span>
                  <span className="text-sm">{avg.toFixed(1)}</span>
                </div>
                <Progress value={(avg / 5) * 100} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Reviews */}
      {recentReviews.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Recent Reviews
            </CardTitle>
            <CardDescription>What passengers are saying</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentReviews.map((review) => (
              <div key={review.id} className="p-4 border border-border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {new Date(review.timestamp).toLocaleDateString()}
                  </span>
                </div>
                {review.feedback && <p className="text-sm">{review.feedback}</p>}
                {review.reportedIssue && (
                  <div className="flex items-start gap-2 p-2 bg-destructive/5 border border-destructive/20 rounded">
                    <AlertCircle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="text-destructive">
                        <strong>Reported Issue ({review.reportedIssue.severity}):</strong>
                      </p>
                      <p className="text-muted-foreground">{review.reportedIssue.description}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
