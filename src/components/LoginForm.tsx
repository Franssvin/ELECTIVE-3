import { useState } from "react";
import { Lock, User, Car } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LoginFormProps {
  onLogin: (role: "user" | "admin" | "driver", email: string) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [driverEmail, setDriverEmail] = useState("");
  const [driverPassword, setDriverPassword] = useState("");

  const handleUserLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (userEmail && userPassword) {
      onLogin("user", userEmail);
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminEmail && adminPassword) {
      onLogin("admin", adminEmail);
    }
  };

  const handleDriverLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (driverEmail && driverPassword) {
      onLogin("driver", driverEmail);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:flex flex-col items-center justify-center space-y-6 text-center">
          <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center shadow-xl">
            <Car className="h-12 w-12 text-white" />
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl">VanEase</h1>
            <p className="text-xl text-muted-foreground max-w-md">
              Connecting Users and Drivers Seamlessly
            </p>
            <p className="text-sm text-muted-foreground">
              Puerto Princesa, Palawan
            </p>
          </div>
          <div className="w-full max-w-md rounded-xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1752129758590-50d9e385cf87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWVydG8lMjBwcmluY2VzYSUyMHBoaWxpcHBpbmVzfGVufDF8fHx8MTc1OTczMjI0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Puerto Princesa"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>

        {/* Right Side - Login Forms */}
        <div className="flex items-center justify-center">
          <Card className="w-full max-w-md shadow-2xl">
            <CardHeader className="text-center">
              <div className="lg:hidden w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg mx-auto mb-4">
                <Car className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="lg:hidden">VanEase</CardTitle>
              <CardDescription>
                Sign in to your account to continue
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="user" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="user" className="gap-2">
                    <User className="h-4 w-4" />
                    User
                  </TabsTrigger>
                  <TabsTrigger value="driver" className="gap-2">
                    <Car className="h-4 w-4" />
                    Driver
                  </TabsTrigger>
                  <TabsTrigger value="admin" className="gap-2">
                    <Lock className="h-4 w-4" />
                    Admin
                  </TabsTrigger>
                </TabsList>

                {/* User Login */}
                <TabsContent value="user">
                  <form onSubmit={handleUserLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="user-email">Email</Label>
                      <Input
                        id="user-email"
                        type="email"
                        placeholder="user@example.com"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="user-password">Password</Label>
                      <Input
                        id="user-password"
                        type="password"
                        placeholder="Enter your password"
                        value={userPassword}
                        onChange={(e) => setUserPassword(e.target.value)}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-primary"
                      size="lg"
                    >
                      Sign In as User
                    </Button>
                    <div className="text-center space-y-2">
                      <button
                        type="button"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        Forgot password?
                      </button>
                      <p className="text-sm text-muted-foreground">
                        Demo: Use any email and password
                      </p>
                    </div>
                  </form>
                </TabsContent>

                {/* Driver Login */}
                <TabsContent value="driver">
                  <form onSubmit={handleDriverLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="driver-email">Driver Email</Label>
                      <Input
                        id="driver-email"
                        type="email"
                        placeholder="driver@vanease.ph"
                        value={driverEmail}
                        onChange={(e) => setDriverEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="driver-password">Password</Label>
                      <Input
                        id="driver-password"
                        type="password"
                        placeholder="Enter your password"
                        value={driverPassword}
                        onChange={(e) => setDriverPassword(e.target.value)}
                        required
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="remember-me"
                        className="h-4 w-4 rounded border-gray-300"
                      />
                      <Label htmlFor="remember-me" className="text-sm cursor-pointer">
                        Remember me
                      </Label>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-primary"
                      size="lg"
                    >
                      Sign In as Driver
                    </Button>
                    <div className="text-center space-y-2">
                      <button
                        type="button"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        Forgot password?
                      </button>
                      <p className="text-sm text-muted-foreground">
                        Demo: Use any email and password
                      </p>
                    </div>
                  </form>
                </TabsContent>

                {/* Admin Login */}
                <TabsContent value="admin">
                  <form onSubmit={handleAdminLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Admin Email</Label>
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="admin@vanease.ph"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-password">Admin Password</Label>
                      <Input
                        id="admin-password"
                        type="password"
                        placeholder="Enter admin password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-secondary"
                      size="lg"
                    >
                      Sign In as Admin
                    </Button>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">
                        Demo: Use any email and password
                      </p>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>

              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground">
                  Don't have an account?{" "}
                  <button className="text-primary hover:underline">
                    Sign up
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}