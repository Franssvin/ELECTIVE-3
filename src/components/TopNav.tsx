import { Menu, User, Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface TopNavProps {
  onMenuClick?: () => void;
  userRole: "user" | "admin" | "driver";
}

export function TopNav({ onMenuClick, userRole }: TopNavProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border px-4 lg:px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {(userRole === "admin" || userRole === "driver") && (
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5" />
          </Button>
        )}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white">V</span>
          </div>
          <span className="text-secondary tracking-tight">VanEase</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
        </Button>
        <Avatar className="h-9 w-9 cursor-pointer">
          <AvatarFallback className="bg-primary text-white">
            {userRole === "admin" ? "A" : userRole === "driver" ? "D" : "U"}
          </AvatarFallback>
        </Avatar>
      </div>
    </nav>
  );
}