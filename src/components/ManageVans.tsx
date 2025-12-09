import { useState } from "react";
import { Plus, Search, Edit, Trash2, MoreVertical } from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Van } from "./VanCard";

interface ManageVansProps {
  vans: Van[];
  onAddVan: (van: Partial<Van>) => void;
  onEditVan: (van: Van) => void;
  onDeleteVan: (vanId: string) => void;
}

export function ManageVans({ vans, onAddVan, onEditVan, onDeleteVan }: ManageVansProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newVan, setNewVan] = useState({
    name: "",
    route: "",
    capacity: 12,
    pricePerSeat: 250,
  });

  const filteredVans = vans.filter((van) =>
    van.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    van.route.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddVan = () => {
    onAddVan(newVan);
    setIsAddModalOpen(false);
    setNewVan({ name: "", route: "", capacity: 12, pricePerSeat: 250 });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2>Manage Vans</h2>
          <p className="text-muted-foreground mt-1">
            Manage your van fleet and routes
          </p>
        </div>
        <Button className="bg-primary gap-2" onClick={() => setIsAddModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Van
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search vans..."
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
              <TableHead>Van Name</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Price/Seat</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredVans.map((van) => (
              <TableRow key={van.id}>
                <TableCell>{van.name}</TableCell>
                <TableCell className="max-w-[200px] truncate">{van.route}</TableCell>
                <TableCell>{van.capacity} seats</TableCell>
                <TableCell>₱{van.pricePerSeat}</TableCell>
                <TableCell>{van.driver.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{van.rating} ⭐</Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEditVan(van)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => onDeleteVan(van.id)}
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

      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Van</DialogTitle>
            <DialogDescription>
              Enter the details for the new van
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Van Name</Label>
              <Input
                placeholder="e.g., Toyota Hiace"
                value={newVan.name}
                onChange={(e) => setNewVan({ ...newVan, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Route</Label>
              <Input
                placeholder="e.g., Puerto Princesa to El Nido"
                value={newVan.route}
                onChange={(e) => setNewVan({ ...newVan, route: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Capacity</Label>
                <Input
                  type="number"
                  value={newVan.capacity}
                  onChange={(e) =>
                    setNewVan({ ...newVan, capacity: parseInt(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Price per Seat (₱)</Label>
                <Input
                  type="number"
                  value={newVan.pricePerSeat}
                  onChange={(e) =>
                    setNewVan({ ...newVan, pricePerSeat: parseInt(e.target.value) })
                  }
                />
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setIsAddModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-primary"
                onClick={handleAddVan}
                disabled={!newVan.name || !newVan.route}
              >
                Add Van
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}