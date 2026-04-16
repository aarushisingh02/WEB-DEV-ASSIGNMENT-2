import { useNavigate } from "react-router";
import { Calendar, MapPin, Users, Search, TrendingUp } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { getEvents } from "../utils/storage";
import { useEffect, useState } from "react";
import { Event } from "../types";

export function HomePage() {
  const navigate = useNavigate();
  const [featuredEvents, setFeaturedEvents] = useState<Event[]>([]);

  useEffect(() => {
    const events = getEvents();
    const featured = events.filter((e) => e.featured).slice(0, 3);
    setFeaturedEvents(featured);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-rose-500 text-white py-24 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 font-bold">
              Discover Amazing Events Near You
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-indigo-100">
              From concerts to conferences, find and register for events that inspire you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-indigo-600 hover:bg-indigo-50 shadow-2xl text-lg px-8 py-6"
                onClick={() => navigate("/events")}
              >
                <Search className="size-5 mr-2" />
                Browse Events
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/20 backdrop-blur-sm text-lg px-8 py-6"
                onClick={() => navigate("/login")}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-2xl mb-4 shadow-lg">
                <Calendar className="size-10 text-indigo-600" />
              </div>
              <h3 className="text-5xl mb-2 font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{getEvents().length}+</h3>
              <p className="text-slate-600 text-lg">Active Events</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-rose-100 to-rose-50 rounded-2xl mb-4 shadow-lg">
                <Users className="size-10 text-rose-600" />
              </div>
              <h3 className="text-5xl mb-2 font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">10K+</h3>
              <p className="text-slate-600 text-lg">Registered Users</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-100 to-cyan-50 rounded-2xl mb-4 shadow-lg">
                <TrendingUp className="size-10 text-cyan-600" />
              </div>
              <h3 className="text-5xl mb-2 font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">98%</h3>
              <p className="text-slate-600 text-lg">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Featured Events</h2>
            <p className="text-gray-600 text-lg">
              Don't miss out on these popular upcoming events
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <Card
                key={event.id}
                className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => navigate(`/events/${event.id}`)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 right-3 bg-indigo-600 shadow-lg">
                    {event.category}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl mb-2">{event.title}</h3>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="size-4" />
                      <span>{formatDate(event.date)} at {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="size-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="size-4" />
                      <span>
                        {event.registeredCount} / {event.capacity} registered
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      ${event.price}
                    </span>
                    <Button size="sm" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button size="lg" onClick={() => navigate("/events")}>
              View All Events
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-b from-white via-slate-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Browse by Category</h2>
            <p className="text-gray-600 text-lg">
              Find events that match your interests
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {["Technology", "Business", "Music", "Arts", "Sports", "Food", "Education", "Health"].map(
              (category) => (
                <Card
                  key={category}
                  className="p-8 text-center hover:shadow-2xl transition-all cursor-pointer border-2 hover:border-indigo-300 hover:bg-gradient-to-br hover:from-indigo-50 hover:via-purple-50 hover:to-rose-50 group"
                  onClick={() => navigate(`/events?category=${category}`)}
                >
                  <h3 className="text-xl font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">{category}</h3>
                </Card>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-cyan-500 via-cyan-400 to-indigo-500 text-white overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl mb-6 font-bold">Ready to Create Your Event?</h2>
          <p className="text-xl mb-10 text-cyan-50 max-w-2xl mx-auto">
            Join thousands of organizers using Eventify to create memorable experiences
          </p>
          <Button
            size="lg"
            className="bg-white text-indigo-600 hover:bg-indigo-50 shadow-2xl text-lg px-8 py-6"
            onClick={() => navigate("/login")}
          >
            Get Started Now
          </Button>
        </div>
      </section>
    </div>
  );
}