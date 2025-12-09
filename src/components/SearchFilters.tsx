import { Search, SlidersHorizontal, MapPin, Calendar } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";

interface SearchFiltersProps {
  onSearchChange: (query: string) => void;
  activeFilters: string[];
  onFilterToggle: (filter: string) => void;
}

export function SearchFilters({ onSearchChange, activeFilters, onFilterToggle }: SearchFiltersProps) {
  const filterOptions = [
    "Air-conditioned",
    "WiFi Available",
    "Pet-friendly",
    "Luggage Space",
    "8-seater",
    "12-seater",
    "15-seater",
  ];

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search destinations or routes..."
            className="pl-9 bg-white"
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="space-y-4">
              <h4 className="text-sm">Filters</h4>
              <div className="flex flex-wrap gap-2">
                {filterOptions.map((filter) => (
                  <Badge
                    key={filter}
                    variant={activeFilters.includes(filter) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => onFilterToggle(filter)}
                  >
                    {filter}
                  </Badge>
                ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeFilters.map((filter) => (
            <Badge
              key={filter}
              variant="secondary"
              className="cursor-pointer"
              onClick={() => onFilterToggle(filter)}
            >
              {filter} ×
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}