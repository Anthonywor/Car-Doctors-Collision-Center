import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Loader2, Trash2, Check, Mail, Phone, Calendar, ArrowLeft, LogOut, Car, Wrench, Image, Users, Download } from "lucide-react";
import type { ContactSubmission, GalleryItem, NewsletterSubscriber } from "@shared/schema";

function LoginForm({ onLogin }: { onLogin: (token: string) => void }) {
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (data.success) {
        onLogin(data.token);
        localStorage.setItem("adminToken", data.token);
      } else {
        toast({
          title: "Error",
          description: "Invalid password",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to login",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Admin Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                data-testid="input-admin-password"
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading} data-testid="button-admin-login">
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function ContactSubmissions({ token }: { token: string }) {
  const { toast } = useToast();

  const { data: submissions, isLoading } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contacts"],
    queryFn: async () => {
      const response = await fetch("/api/admin/contacts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch");
      return response.json();
    },
  });

  const markReadMutation = useMutation({
    mutationFn: async (id: number) => {
      await fetch(`/api/admin/contacts/${id}/read`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await fetch(`/api/admin/contacts/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
      toast({ title: "Deleted", description: "Contact submission deleted" });
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!submissions?.length) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No contact submissions yet
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {submissions.map((submission) => (
        <Card key={submission.id} className={submission.read ? "opacity-60" : ""} data-testid={`card-contact-${submission.id}`}>
          <CardContent className="pt-4">
            <div className="flex flex-wrap justify-between items-start gap-4">
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">{submission.name}</h3>
                  {!submission.read && <Badge variant="secondary">New</Badge>}
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Mail className="h-3 w-3" />
                    <a href={`mailto:${submission.email}`} className="hover:underline">
                      {submission.email}
                    </a>
                  </span>
                  {submission.phone && (
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      <a href={`tel:${submission.phone}`} className="hover:underline">
                        {submission.phone}
                      </a>
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {submission.createdAt ? new Date(submission.createdAt).toLocaleDateString() : "N/A"}
                  </span>
                </div>
                {(submission.vehicle || submission.service) && (
                  <div className="flex flex-wrap gap-4 text-sm">
                    {submission.vehicle && (
                      <span className="flex items-center gap-1">
                        <Car className="h-3 w-3 text-primary" />
                        <span className="font-medium">{submission.vehicle}</span>
                      </span>
                    )}
                    {submission.service && (
                      <span className="flex items-center gap-1">
                        <Wrench className="h-3 w-3 text-primary" />
                        <span>{submission.service}</span>
                      </span>
                    )}
                  </div>
                )}
                <p className="text-sm whitespace-pre-wrap">{submission.message}</p>
                {submission.vinImage && (
                  <div className="mt-3">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                      <Image className="h-3 w-3" />
                      <span>VIN Photo</span>
                    </div>
                    <a
                      href={submission.vinImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <img
                        src={submission.vinImage}
                        alt="VIN number"
                        className="w-32 h-24 object-cover rounded-md border hover:opacity-80 transition-opacity"
                        data-testid={`img-vin-${submission.id}`}
                      />
                    </a>
                  </div>
                )}
                {submission.images && submission.images.length > 0 && (
                  <div className="mt-3">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                      <Image className="h-3 w-3" />
                      <span>Damage Photos ({submission.images.length})</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {submission.images.map((img, index) => (
                        <a
                          key={index}
                          href={img}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <img
                            src={img}
                            alt={`Damage photo ${index + 1}`}
                            className="w-24 h-24 object-cover rounded-md border hover:opacity-80 transition-opacity"
                            data-testid={`img-submission-${submission.id}-${index}`}
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                {!submission.read && (
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => markReadMutation.mutate(submission.id)}
                    disabled={markReadMutation.isPending}
                    data-testid={`button-mark-read-${submission.id}`}
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => deleteMutation.mutate(submission.id)}
                  disabled={deleteMutation.isPending}
                  data-testid={`button-delete-contact-${submission.id}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function SubscribersManager({ token }: { token: string }) {
  const { toast } = useToast();

  const { data: subscribers, isLoading } = useQuery<NewsletterSubscriber[]>({
    queryKey: ["/api/admin/subscribers"],
    queryFn: async () => {
      const response = await fetch("/api/admin/subscribers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch");
      return response.json();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await fetch(`/api/admin/subscribers/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/subscribers"] });
      toast({ title: "Deleted", description: "Subscriber removed" });
    },
  });

  const exportCSV = () => {
    if (!subscribers?.length) return;
    const csv = "Email,Phone,Subscribed Date\n" + subscribers.map(s => 
      `${s.email},${s.phone || ""},${s.createdAt ? new Date(s.createdAt).toLocaleDateString() : "N/A"}`
    ).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subscribers-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          <span className="font-semibold">{subscribers?.length || 0} Subscribers</span>
        </div>
        {subscribers && subscribers.length > 0 && (
          <Button variant="outline" onClick={exportCSV} data-testid="button-export-subscribers">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        )}
      </div>

      {!subscribers?.length ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No subscribers yet. The signup form is live on your website!
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {subscribers.map((subscriber) => (
                <div key={subscriber.id} className="flex flex-wrap justify-between items-center gap-2 p-4" data-testid={`row-subscriber-${subscriber.id}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{subscriber.email}</span>
                    </div>
                    {subscriber.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{subscriber.phone}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">
                      {subscriber.createdAt ? new Date(subscriber.createdAt).toLocaleDateString() : "N/A"}
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => deleteMutation.mutate(subscriber.id)}
                      disabled={deleteMutation.isPending}
                      data-testid={`button-delete-subscriber-${subscriber.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function GalleryManager({ token }: { token: string }) {
  const { toast } = useToast();
  const [newItem, setNewItem] = useState({
    vehicle: "",
    service: "",
    beforeImage: "",
    afterImage: "",
  });

  const { data: items, isLoading } = useQuery<GalleryItem[]>({
    queryKey: ["/api/gallery"],
  });

  const createMutation = useMutation({
    mutationFn: async (item: typeof newItem) => {
      await fetch("/api/admin/gallery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(item),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      setNewItem({ vehicle: "", service: "", beforeImage: "", afterImage: "" });
      toast({ title: "Success", description: "Gallery item added" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add gallery item", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await fetch(`/api/admin/gallery/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({ title: "Deleted", description: "Gallery item deleted" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(newItem);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add New Gallery Item</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle (Year/Make/Model)</Label>
                <Input
                  id="vehicle"
                  value={newItem.vehicle}
                  onChange={(e) => setNewItem({ ...newItem, vehicle: e.target.value })}
                  placeholder="2022 Honda Accord"
                  required
                  data-testid="input-gallery-vehicle"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="service">Service Type</Label>
                <Input
                  id="service"
                  value={newItem.service}
                  onChange={(e) => setNewItem({ ...newItem, service: e.target.value })}
                  placeholder="Collision Repair"
                  required
                  data-testid="input-gallery-service"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="beforeImage">Before Image URL</Label>
                <Input
                  id="beforeImage"
                  value={newItem.beforeImage}
                  onChange={(e) => setNewItem({ ...newItem, beforeImage: e.target.value })}
                  placeholder="/attached_assets/before.jpg"
                  required
                  data-testid="input-gallery-before"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="afterImage">After Image URL</Label>
                <Input
                  id="afterImage"
                  value={newItem.afterImage}
                  onChange={(e) => setNewItem({ ...newItem, afterImage: e.target.value })}
                  placeholder="/attached_assets/after.jpg"
                  required
                  data-testid="input-gallery-after"
                />
              </div>
            </div>
            <Button type="submit" disabled={createMutation.isPending} data-testid="button-add-gallery">
              {createMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add Gallery Item"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Current Gallery Items (Database)</h3>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : !items?.length ? (
          <div className="text-center py-8 text-muted-foreground">
            No gallery items in database. The gallery is currently using static images built into the website.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <Card key={item.id} data-testid={`card-gallery-admin-${item.id}`}>
                <CardContent className="pt-4">
                  <div className="aspect-video bg-muted rounded overflow-hidden mb-3">
                    <img
                      src={item.beforeImage}
                      alt={`Before - ${item.vehicle}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="font-semibold text-sm">{item.vehicle}</p>
                      <p className="text-xs text-muted-foreground">{item.service}</p>
                    </div>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => deleteMutation.mutate(item.id)}
                      disabled={deleteMutation.isPending}
                      data-testid={`button-delete-gallery-${item.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Admin() {
  const [token, setToken] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const savedToken = localStorage.getItem("adminToken");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setToken(null);
  };

  if (!token) {
    return <LoginForm onLogin={setToken} />;
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/")}
              data-testid="button-back-home"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="font-heading font-bold text-xl">Car Doctors Admin</h1>
          </div>
          <Button variant="outline" onClick={handleLogout} data-testid="button-logout">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="contacts">
          <TabsList className="mb-6">
            <TabsTrigger value="contacts" data-testid="tab-contacts">Contact Submissions</TabsTrigger>
            <TabsTrigger value="subscribers" data-testid="tab-subscribers">Subscribers</TabsTrigger>
            <TabsTrigger value="gallery" data-testid="tab-gallery">Gallery Manager</TabsTrigger>
          </TabsList>
          <TabsContent value="contacts">
            <ContactSubmissions token={token} />
          </TabsContent>
          <TabsContent value="subscribers">
            <SubscribersManager token={token} />
          </TabsContent>
          <TabsContent value="gallery">
            <GalleryManager token={token} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
