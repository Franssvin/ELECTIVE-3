import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Camera, Package, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner@2.0.3";

export interface BaggageItem {
  id: string;
  itemName: string;
  category: string;
  quantity: number;
  estimatedValue?: number;
  description?: string;
  photoUrl?: string;
  status: "pending" | "checked-in" | "in-transit" | "delivered";
  qrCode: string;
  bookingId: string;
}

interface BaggageRegistrationProps {
  bookingId: string;
  onAddBaggage: (items: BaggageItem[]) => void;
  existingItems?: BaggageItem[];
}

export function BaggageRegistration({ bookingId, onAddBaggage, existingItems = [] }: BaggageRegistrationProps) {
  const [items, setItems] = useState<BaggageItem[]>(existingItems);
  const [currentItem, setCurrentItem] = useState({
    itemName: "",
    category: "",
    quantity: 1,
    estimatedValue: undefined as number | undefined,
    description: "",
  });

  const categories = [
    "Backpack",
    "Luggage/Suitcase",
    "Box/Package",
    "Sports Equipment",
    "Electronics",
    "Personal Items",
    "Food Items",
    "Other",
  ];

  const handleAddItem = () => {
    if (!currentItem.itemName || !currentItem.category) {
      toast.error("Please fill in item name and category");
      return;
    }

    const newItem: BaggageItem = {
      id: `BAG${Date.now()}`,
      ...currentItem,
      status: "pending",
      qrCode: `QR${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
      bookingId,
    };

    setItems([...items, newItem]);
    setCurrentItem({
      itemName: "",
      category: "",
      quantity: 1,
      estimatedValue: undefined,
      description: "",
    });
    toast.success("Baggage item added");
  };

  const handleRemoveItem = (itemId: string) => {
    setItems(items.filter((item) => item.id !== itemId));
    toast.success("Item removed");
  };

  const handleSubmit = () => {
    if (items.length === 0) {
      toast.error("Please add at least one baggage item");
      return;
    }
    onAddBaggage(items);
    toast.success("Baggage registration submitted");
  };

  const getCategoryIcon = (category: string) => {
    return <Package className="h-4 w-4" />;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Register Your Baggage
          </CardTitle>
          <CardDescription>
            Add details about items you're bringing for secure tracking throughout your journey
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="itemName">Item Name *</Label>
              <Input
                id="itemName"
                placeholder="e.g., Blue Travel Backpack"
                value={currentItem.itemName}
                onChange={(e) => setCurrentItem({ ...currentItem, itemName: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={currentItem.category}
                onValueChange={(value) => setCurrentItem({ ...currentItem, category: value })}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={currentItem.quantity}
                onChange={(e) => setCurrentItem({ ...currentItem, quantity: parseInt(e.target.value) || 1 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="value">Estimated Value (₱) - Optional</Label>
              <Input
                id="value"
                type="number"
                placeholder="0.00"
                value={currentItem.estimatedValue || ""}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, estimatedValue: parseFloat(e.target.value) || undefined })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description - Optional</Label>
            <Textarea
              id="description"
              placeholder="Add any additional details about the item..."
              rows={2}
              value={currentItem.description}
              onChange={(e) => setCurrentItem({ ...currentItem, description: e.target.value })}
            />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 gap-2">
              <Camera className="h-4 w-4" />
              Add Photo
            </Button>
            <Button onClick={handleAddItem} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Item
            </Button>
          </div>
        </CardContent>
      </Card>

      {items.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Registered Items ({items.length})</CardTitle>
            <CardDescription>Review your baggage items before submitting</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between p-4 border border-border rounded-lg bg-muted/30"
                >
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(item.category)}
                      <span>{item.itemName}</span>
                      <Badge variant="secondary">{item.category}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Quantity: {item.quantity}
                      {item.estimatedValue && ` • Value: ₱${item.estimatedValue.toLocaleString()}`}
                    </div>
                    {item.description && (
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    )}
                    <div className="text-xs text-muted-foreground">QR Code: {item.qrCode}</div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveItem(item.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <Button onClick={handleSubmit} className="w-full mt-4">
              Submit Baggage Registration
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
