import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Star,
  Search,
  Filter,
  TrendingDown,
  AlertCircle,
  MessageSquare,
  User,
  Download,
  Eye,
} from "lucide-react";
import { DriverRating } from "./RatingModal";
import { toast } from "sonner@2.0.3";

interface AdminRatingsManagementProps {
  ratings: DriverRating[];
  drivers: Array<{ id: string; name: string; averageRating: number; totalRatings: number }>;
}

export function AdminRatingsManagement({ ratings, drivers }: AdminRatingsManagementProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRating, setFilterRating] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"recent" | "rating" | "issues">("recent");
  const [selectedTab, setSelectedTab] = useState("overview");

  // Filter and sort ratings
  const filteredRatings = ratings
    .filter((rating) => {
      const matchesSearch =
        rating.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rating.bookingId.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesRating =
        filterRating === "all" ||
        (filterRating === "5" && rating.rating === 5) ||
        (filterRating === "4" && rating.rating === 4) ||
        (filterRating === "3" && rating.rating === 3) ||
        (filterRating === "low" && rating.rating <= 2);

      return matchesSearch && matchesRating;
    })
    .sort((a, b) => {
      if (sortBy === "recent") return b.timestamp.getTime() - a.timestamp.getTime();
      if (sortBy === "rating") return a.rating - b.rating;
      if (sortBy === "issues") {
        if (a.reportedIssue && !b.reportedIssue) return -1;
        if (!a.reportedIssue && b.reportedIssue) return 1;
        return 0;
      }
      return 0;
    });

  // Statistics
  const totalRatings = ratings.length;
  const averageRating = ratings.reduce((sum, r) => sum + r.rating, 0) / totalRatings || 0;
  const reportedIssues = ratings.filter((r) => r.reportedIssue).length;
  const lowRatedDrivers = drivers.filter((d) => d.averageRating < 3.5).length;

  // Top performers
  const topDrivers = [...drivers]
    .sort((a, b) => b.averageRating - a.averageRating)
    .slice(0, 5);

  // Drivers needing attention
  const attentionDrivers = drivers.filter((d) => d.averageRating < 3.5 || d.averageRating === 0);

  const handleViewDriver = (driverId: string) => {
    toast("Viewing driver profile", { description: driverId });
  };

  const handleExportData = () => {
    toast.success("Exporting ratings data");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Ratings & Feedback Management</h2>
          <p className="text-muted-foreground">Monitor driver performance and passenger feedback</p>
        </div>
        <Button onClick={handleExportData} className="gap-2">
          <Download className="h-4 w-4" />
          Export Data
        </Button>
      </div>

      {/* Statistics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Reviews</p>
                <p className="text-2xl">{totalRatings}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-2xl flex items-center gap-1">
                  {averageRating.toFixed(1)}
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                </p>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Reported Issues</p>
                <p className="text-2xl text-destructive">{reportedIssues}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Need Attention</p>
                <p className="text-2xl text-orange-500">{lowRatedDrivers}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reviews">All Reviews</TabsTrigger>
          <TabsTrigger value="issues">Reported Issues</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top Performers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Top Performing Drivers
                </CardTitle>
                <CardDescription>Highest rated drivers this period</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topDrivers.map((driver, index) => (
                    <div
                      key={driver.id}
                      className="flex items-center justify-between p-3 border border-border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">{index + 1}</Badge>
                        <div>
                          <p className="text-sm">{driver.name}</p>
                          <p className="text-xs text-muted-foreground">{driver.totalRatings} reviews</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{driver.averageRating.toFixed(1)}</span>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => handleViewDriver(driver.id)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Drivers Needing Attention */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  Drivers Needing Attention
                </CardTitle>
                <CardDescription>Low ratings or recent issues</CardDescription>
              </CardHeader>
              <CardContent>
                {attentionDrivers.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="text-sm">All drivers performing well!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {attentionDrivers.slice(0, 5).map((driver) => (
                      <div
                        key={driver.id}
                        className="flex items-center justify-between p-3 border-2 border-orange-500/20 rounded-lg bg-orange-500/5"
                      >
                        <div>
                          <p className="text-sm">{driver.name}</p>
                          <p className="text-xs text-muted-foreground">{driver.totalRatings} reviews</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive" className="gap-1">
                            <Star className="h-3 w-3" />
                            {driver.averageRating.toFixed(1)}
                          </Badge>
                          <Button variant="outline" size="sm" onClick={() => handleViewDriver(driver.id)}>
                            Review
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* All Reviews Tab */}
        <TabsContent value="reviews" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by driver or booking ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterRating} onValueChange={setFilterRating}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Filter by rating" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ratings</SelectItem>
                    <SelectItem value="5">5 Stars</SelectItem>
                    <SelectItem value="4">4 Stars</SelectItem>
                    <SelectItem value="3">3 Stars</SelectItem>
                    <SelectItem value="low">2 Stars & Below</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={(val) => setSortBy(val as any)}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="rating">Lowest Rating</SelectItem>
                    <SelectItem value="issues">Issues First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Reviews List */}
          <div className="space-y-3">
            {filteredRatings.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No reviews found</p>
                </CardContent>
              </Card>
            ) : (
              filteredRatings.map((rating) => (
                <Card key={rating.id} className={rating.reportedIssue ? "border-2 border-destructive/30" : ""}>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <User className="h-10 w-10 p-2 rounded-full bg-muted" />
                          <div>
                            <p>{rating.driverName}</p>
                            <p className="text-sm text-muted-foreground">Booking: {rating.bookingId}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 mb-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= rating.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-muted-foreground/30"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {new Date(rating.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {rating.feedback && (
                        <p className="text-sm bg-muted/50 p-3 rounded-lg">{rating.feedback}</p>
                      )}

                      {rating.reportedIssue && (
                        <div className="p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-sm">
                                <strong className="text-destructive">
                                  Reported Issue ({rating.reportedIssue.severity} severity):
                                </strong>
                              </p>
                              <p className="text-sm text-muted-foreground mt-1">
                                {rating.reportedIssue.description}
                              </p>
                            </div>
                            <Button size="sm" variant="destructive">
                              Take Action
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* Issues Tab */}
        <TabsContent value="issues" className="space-y-4">
          {ratings.filter((r) => r.reportedIssue).length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center text-muted-foreground">
                <AlertCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No reported issues at this time</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {ratings
                .filter((r) => r.reportedIssue)
                .map((rating) => (
                  <Card key={rating.id} className="border-2 border-destructive/30">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p>{rating.driverName}</p>
                              <Badge
                                variant={
                                  rating.reportedIssue?.severity === "high"
                                    ? "destructive"
                                    : rating.reportedIssue?.severity === "medium"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {rating.reportedIssue?.severity} Priority
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">Booking: {rating.bookingId}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(rating.timestamp).toLocaleString()}
                            </p>
                          </div>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= rating.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-muted-foreground/30"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                          <p className="text-sm">{rating.reportedIssue?.description}</p>
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" className="flex-1">
                            Contact Driver
                          </Button>
                          <Button variant="outline" className="flex-1">
                            Contact Passenger
                          </Button>
                          <Button variant="destructive" className="flex-1">
                            Escalate Issue
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
