import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  DollarSign,
  Building,
  ArrowLeft,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { getEventById, saveRegistration, getCurrentUser } from "../utils/storage";
import { Event, Registration } from "../types";
import { toast } from "sonner";

export function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [event, setEvent] = useState<Event | null>(null);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [ticketCount, setTicketCount] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const currentUser = getCurrentUser();

  useEffect(() => {
    if (id) {
      const foundEvent = getEventById(id);
      if (foundEvent) {
        setEvent(foundEvent);
      } else {
        navigate("/events");
      }
    }
  }, [id, navigate]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleRegister = () => {
    if (!currentUser) {
      toast.error("Please login to register for events");
      navigate("/login");
      return;
    }
    setShowRegisterModal(true);
  };

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();

    if (!event) return;

    // Check capacity
    if (event.registeredCount + ticketCount > event.capacity) {
      toast.error("Not enough tickets available");
      return;
    }

    const registration: Registration = {
      id: Date.now().toString(),
      eventId: event.id,
      userName: formData.name,
      userEmail: formData.email,
      userPhone: formData.phone,
      registeredAt: new Date().toISOString(),
      ticketCount: ticketCount,
    };

    saveRegistration(registration);
    
    // Update local event state
    const updatedEvent = { ...event, registeredCount: event.registeredCount + ticketCount };
    setEvent(updatedEvent);

    toast.success(`Successfully registered for ${event.title}!`);
    setShowRegisterModal(false);
    setFormData({ name: "", email: "", phone: "" });
    setTicketCount(1);
  };

  if (!event) {
    return (
      <div className="py-20 text-center">
        <p>Loading event...</p>
      </div>
    );
  }

  const availableTickets = event.capacity - event.registeredCount;
  const isSoldOut = availableTickets <= 0;

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate("/events")}
        >
          <ArrowLeft className="size-4 mr-2" />
          Back to Events
        </Button>

        {/* Event Header Image */}
        <div className="relative h-96 rounded-xl overflow-hidden mb-8">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <Badge className="mb-3 bg-indigo-600 shadow-lg text-base px-4 py-1">{event.category}</Badge>
            <h1 className="text-4xl md:text-5xl text-white mb-2 font-bold drop-shadow-2xl">
              {event.title}
            </h1>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Event</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{event.description}</p>
              </CardContent>
            </Card>

            {/* Event Details */}
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="size-6 text-indigo-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Date & Time</p>
                      <p className="text-gray-600">{formatDate(event.date)}</p>
                      <p className="text-gray-600">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="size-6 text-rose-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-gray-600">{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building className="size-6 text-cyan-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Organizer</p>
                      <p className="text-gray-600">{event.organizer}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="size-6 text-purple-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Capacity</p>
                      <p className="text-gray-600">
                        {event.registeredCount} / {event.capacity} registered
                      </p>
                      {!isSoldOut && (
                        <p className="text-green-600 text-sm">
                          {availableTickets} tickets available
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Registration */}
          <div>
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-5xl mb-2 font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    ${event.price}
                  </div>
                  <p className="text-gray-600">per ticket</p>
                </div>

                {isSoldOut ? (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                    <p className="text-red-700 font-medium">Sold Out</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-lg p-4 mb-6">
                      <p className="text-rose-700 text-center font-medium">
                        <span className="font-bold text-lg">{availableTickets}</span> tickets
                        remaining
                      </p>
                    </div>

                    <Button
                      className="w-full"
                      size="lg"
                      onClick={handleRegister}
                    >
                      Register Now
                    </Button>
                  </>
                )}

                <div className="mt-6 pt-6 border-t space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Clock className="size-4" />
                    <span>Instant confirmation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="size-4" />
                    <span>Secure payment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="size-4" />
                    <span>Group discounts available</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Registration Modal */}
      <Dialog open={showRegisterModal} onOpenChange={setShowRegisterModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Register for {event.title}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmitRegistration} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="John Doe"
              />
            </div>

            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="john@example.com"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <Label htmlFor="tickets">Number of Tickets *</Label>
              <Input
                id="tickets"
                type="number"
                min="1"
                max={Math.min(10, availableTickets)}
                required
                value={ticketCount}
                onChange={(e) => setTicketCount(parseInt(e.target.value))}
              />
              <p className="text-xs text-gray-500 mt-1">
                Maximum {Math.min(10, availableTickets)} tickets per registration
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-indigo-50 rounded-lg p-6 border border-indigo-100">
              <div className="flex justify-between mb-3 text-slate-700">
                <span>Tickets ({ticketCount}x)</span>
                <span className="font-medium">${event.price * ticketCount}</span>
              </div>
              <div className="border-t border-indigo-200 pt-3 flex justify-between font-bold text-xl">
                <span className="text-slate-800">Total</span>
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">${event.price * ticketCount}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setShowRegisterModal(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Confirm Registration
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}