import { useState } from "react";
import { Plus, Search, Edit, Trash2, MoreVertical, Shield } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Driver } from "./DriverProfileCard";

interface ManageDriversProps {
  drivers: Driver[];
  onAddDriver: (driver: Partial<Driver>) => void;
  onEditDriver: (driver: Driver) => void;
  onDeleteDriver: (driverId: string) => void;
}

export function ManageDrivers({
  drivers,
  onAddDriver,
  onEditDriver,
  onDeleteDriver,
}: ManageDriversProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDrivers = drivers.filter((driver) =>
    driver.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2>Manage Drivers</h2>
          <p className="text-muted-foreground mt-1">
            Manage your driver roster and assignments
          </p>
        </div>
        <Button className="bg-primary gap-2" onClick={() => onAddDriver({})}>
          <Plus className="h-4 w-4" />
          Add Driver
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search drivers..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Driver</TableHead>
              <TableHead>Experience</TableHead>
              <TableHead>Completed Trips</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDrivers.map((driver) => (
              <TableRow key={driver.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={driver.avatarUrl} alt={driver.name} />
                      <AvatarFallback className="bg-primary text-white">
                        {driver.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <span>{driver.name}</span>
                        {driver.verified && (
                          <Shield className="h-3.5 w-3.5 text-primary" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {driver.phoneNumber}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{driver.experience}</TableCell>
                <TableCell>{driver.completedTrips}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{driver.rating} ⭐</Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={driver.verified ? "default" : "outline"}
                    className={driver.verified ? "bg-primary" : ""}
                  >
                    {driver.verified ? "Verified" : "Pending"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEditDriver(driver)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => onDeleteDriver(driver.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}