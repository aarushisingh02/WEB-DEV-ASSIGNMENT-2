import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Plus,
  Edit,
  Trash2,
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  Eye,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  getEvents,
  getRegistrations,
  getCurrentUser,
  saveEvent,
  deleteEvent,
  deleteRegistration,
  getRegistrationsByEvent,
} from "../utils/storage";
import { Event, Registration } from "../types";
import { toast } from "sonner";

export function AdminDashboard() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showRegistrationsModal, setShowRegistrationsModal] = useState(false);
  const [selectedEventRegistrations, setSelectedEventRegistrations] = useState<
    Registration[]
  >([]);
  const [selectedEventTitle, setSelectedEventTitle] = useState("");
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    category: "Technology",
    capacity: "100",
    price: "0",
    imageUrl: "",
    organizer: "",
    featured: false,
  });

  useEffect(() => {
    if (!currentUser?.isAdmin) {
      toast.error("Access denied. Admin privileges required.");
      navigate("/");
      return;
    }

    loadData();
  }, [currentUser, navigate]);

  const loadData = () => {
    setEvents(getEvents());
    setRegistrations(getRegistrations());
  };

  const handleOpenModal = (event?: Event) => {
    if (event) {
      setEditingEvent(event);
      setFormData({
        title: event.title,
        description: event.description,
        date: event.date,
        time: event.time,
        location: event.location,
        category: event.category,
        capacity: event.capacity.toString(),
        price: event.price.toString(),
        imageUrl: event.imageUrl,
        organizer: event.organizer,
        featured: event.featured,
      });
    } else {
      setEditingEvent(null);
      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        location: "",
        category: "Technology",
        capacity: "100",
        price: "0",
        imageUrl: "https://images.unsplash.com/photo-1571645163064-77faa9676a46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMGNvbmZlcmVuY2V8ZW58MXx8fHwxNzc0OTM0MzcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
        organizer: "",
        featured: false,
      });
    }
    setShowEventModal(true);
  };

  const handleSubmitEvent = (e: React.FormEvent) => {
    e.preventDefault();

    const event: Event = {
      id: editingEvent?.id || Date.now().toString(),
      title: formData.title,
      description: formData.description,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      category: formData.category,
      capacity: parseInt(formData.capacity),
      registeredCount: editingEvent?.registeredCount || 0,
      price: parseFloat(formData.price),
      imageUrl: formData.imageUrl,
      organizer: formData.organizer,
      featured: formData.featured,
      createdAt: editingEvent?.createdAt || new Date().toISOString(),
    };

    saveEvent(event);
    loadData();
    setShowEventModal(false);
    toast.success(
      editingEvent ? "Event updated successfully" : "Event created successfully"
    );
  };

  const handleDeleteEvent = (id: string) => {
    if (confirm("Are you sure you want to delete this event?")) {
      deleteEvent(id);
      loadData();
      toast.success("Event deleted successfully");
    }
  };

  const handleViewRegistrations = (eventId: string) => {
    const eventRegs = getRegistrationsByEvent(eventId);
    const event = events.find((e) => e.id === eventId);
    setSelectedEventRegistrations(eventRegs);
    setSelectedEventTitle(event?.title || "");
    setShowRegistrationsModal(true);
  };

  const handleDeleteRegistration = (id: string) => {
    if (confirm("Are you sure you want to delete this registration?")) {
      deleteRegistration(id);
      loadData();
      const eventRegs = getRegistrationsByEvent(selectedEventRegistrations[0]?.eventId);
      setSelectedEventRegistrations(eventRegs);
      toast.success("Registration deleted successfully");
    }
  };

  const totalRevenue = events.reduce(
    (sum, event) => sum + event.price * event.registeredCount,
    0
  );
  const totalAttendees = events.reduce(
    (sum, event) => sum + event.registeredCount,
    0
  );

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Manage events and registrations</p>
          </div>
          <Button onClick={() => handleOpenModal()} size="lg">
            <Plus className="size-5 mr-2" />
            Create Event
          </Button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Events</p>
                  <p className="text-3xl font-bold">{events.length}</p>
                </div>
                <div className="bg-gradient-to-br from-indigo-100 to-indigo-50 p-4 rounded-2xl shadow-lg">
                  <Calendar className="size-7 text-indigo-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Attendees</p>
                  <p className="text-3xl font-bold">{totalAttendees}</p>
                </div>
                <div className="bg-gradient-to-br from-rose-100 to-rose-50 p-4 rounded-2xl shadow-lg">
                  <Users className="size-7 text-rose-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Revenue</p>
                  <p className="text-3xl font-bold">${totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-gradient-to-br from-cyan-100 to-cyan-50 p-4 rounded-2xl shadow-lg">
                  <DollarSign className="size-7 text-cyan-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Registrations</p>
                  <p className="text-3xl font-bold">{registrations.length}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-purple-50 p-4 rounded-2xl shadow-lg">
                  <TrendingUp className="size-7 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="events" className="space-y-6">
          <TabsList>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="registrations">All Registrations</TabsTrigger>
          </TabsList>

          {/* Events Tab */}
          <TabsContent value="events">
            <Card>
              <CardHeader>
                <CardTitle>All Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Event</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Registered</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {events.map((event) => (
                        <TableRow key={event.id}>
                          <TableCell>
                            <div className="font-medium">{event.title}</div>
                            <div className="text-sm text-gray-500">{event.location}</div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{event.category}</Badge>
                          </TableCell>
                          <TableCell>{event.date}</TableCell>
                          <TableCell>
                            {event.registeredCount} / {event.capacity}
                          </TableCell>
                          <TableCell>${event.price}</TableCell>
                          <TableCell>
                            {event.featured && (
                              <Badge className="bg-rose-500">Featured</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewRegistrations(event.id)}
                              >
                                <Eye className="size-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleOpenModal(event)}
                              >
                                <Edit className="size-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteEvent(event.id)}
                              >
                                <Trash2 className="size-4 text-red-600" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Registrations Tab */}
          <TabsContent value="registrations">
            <Card>
              <CardHeader>
                <CardTitle>All Registrations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Event</TableHead>
                        <TableHead>Tickets</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {registrations.map((reg) => {
                        const event = events.find((e) => e.id === reg.eventId);
                        return (
                          <TableRow key={reg.id}>
                            <TableCell>{reg.userName}</TableCell>
                            <TableCell>{reg.userEmail}</TableCell>
                            <TableCell>{reg.userPhone}</TableCell>
                            <TableCell>{event?.title || "Unknown"}</TableCell>
                            <TableCell>{reg.ticketCount}</TableCell>
                            <TableCell>
                              {new Date(reg.registeredAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteRegistration(reg.id)}
                              >
                                <Trash2 className="size-4 text-red-600" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Event Modal */}
      <Dialog open={showEventModal} onOpenChange={setShowEventModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingEvent ? "Edit Event" : "Create New Event"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmitEvent} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Event Title *</Label>
                <Input
                  id="title"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Technology">Technology</SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                    <SelectItem value="Music">Music</SelectItem>
                    <SelectItem value="Arts">Arts</SelectItem>
                    <SelectItem value="Sports">Sports</SelectItem>
                    <SelectItem value="Food">Food</SelectItem>
                    <SelectItem value="Education">Education</SelectItem>
                    <SelectItem value="Health">Health</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                required
                rows={4}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="time">Time *</Label>
                <Input
                  id="time"
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                required
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="capacity">Capacity *</Label>
                <Input
                  id="capacity"
                  type="number"
                  min="1"
                  required
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="price">Price ($) *</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                />
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) =>
                      setFormData({ ...formData, featured: e.target.checked })
                    }
                    className="size-4"
                  />
                  <span className="text-sm">Featured Event</span>
                </label>
              </div>
            </div>

            <div>
              <Label htmlFor="organizer">Organizer *</Label>
              <Input
                id="organizer"
                required
                value={formData.organizer}
                onChange={(e) =>
                  setFormData({ ...formData, organizer: e.target.value })
                }
              />
            </div>

            <div>
              <Label htmlFor="imageUrl">Image URL *</Label>
              <Input
                id="imageUrl"
                type="url"
                required
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setShowEventModal(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                {editingEvent ? "Update Event" : "Create Event"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Registrations Modal */}
      <Dialog
        open={showRegistrationsModal}
        onOpenChange={setShowRegistrationsModal}
      >
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Registrations for {selectedEventTitle}</DialogTitle>
          </DialogHeader>

          {selectedEventRegistrations.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No registrations yet for this event
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Tickets</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selectedEventRegistrations.map((reg) => (
                    <TableRow key={reg.id}>
                      <TableCell>{reg.userName}</TableCell>
                      <TableCell>{reg.userEmail}</TableCell>
                      <TableCell>{reg.userPhone}</TableCell>
                      <TableCell>{reg.ticketCount}</TableCell>
                      <TableCell>
                        {new Date(reg.registeredAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteRegistration(reg.id)}
                        >
                          <Trash2 className="size-4 text-red-600" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}