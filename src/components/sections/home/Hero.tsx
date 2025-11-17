'use client';

import React, { useState, useEffect } from 'react';
import { ChefHat, Star, ArrowRight, Play, Clock, MapPin, Phone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const config = {
    restaurantName: 'Asiatique',
    tagline: 'Authentic Asian Culinary Journey',
    description:
      'Embark on a gastronomic adventure through Asia. Our master chefs blend traditional techniques with modern presentation, creating unforgettable dining experiences with the finest ingredients.',
    ctaText: 'Reserve Your Table',
    ctaHref: '#reservations',
    secondaryCtaText: 'Explore Menu',
    secondaryCtaHref: '#menu',
    videoText: 'Watch Our Story',
    rating: '4.9',
    reviewCount: '2,847',
    specialOffer: 'Grand Opening - 20% Off All Dishes',
    heroImages: [
      '/api/placeholder/1200/800',
      '/api/placeholder/1200/800',
      '/api/placeholder/1200/800',
    ],
    restaurantInfo: {
      hours: 'Open Daily 11:30 AM - 10:30 PM',
      location: '123 Asian District, Culinary Quarter',
      phone: '+1 (555) 123-ASIA',
    },
    menuCategories: [
      {
        id: 'appetizers',
        name: 'Appetizers',
        description: 'Start your journey with our signature starters',
        items: [
          {
            name: 'Dragon Dumplings',
            description: 'Handcrafted pork and shrimp dumplings with ginger soy sauce',
            price: '$12',
            image: '/api/placeholder/300/200',
            spicy: false,
            popular: true,
          },
          {
            name: 'Crispy Spring Rolls',
            description: 'Fresh vegetables wrapped in golden pastry, served with sweet chili sauce',
            price: '$9',
            image: '/api/placeholder/300/200',
            spicy: false,
            popular: false,
          },
          {
            name: 'Spicy Tuna Tartare',
            description: 'Fresh tuna with avocado, sesame oil, and sriracha aioli',
            price: '$16',
            image: '/api/placeholder/300/200',
            spicy: true,
            popular: true,
          },
        ],
      },
      {
        id: 'mains',
        name: 'Main Courses',
        description: 'Signature dishes from across Asia',
        items: [
          {
            name: 'Pad Thai Supreme',
            description: 'Traditional Thai noodles with prawns, tofu, and tamarind sauce',
            price: '$18',
            image: '/api/placeholder/300/200',
            spicy: true,
            popular: true,
          },
          {
            name: 'Miso Glazed Salmon',
            description: 'Atlantic salmon with miso glaze, served with jasmine rice',
            price: '$26',
            image: '/api/placeholder/300/200',
            spicy: false,
            popular: true,
          },
          {
            name: 'Korean BBQ Beef',
            description: 'Marinated bulgogi with kimchi and steamed vegetables',
            price: '$24',
            image: '/api/placeholder/300/200',
            spicy: true,
            popular: false,
          },
        ],
      },
      {
        id: 'desserts',
        name: 'Desserts',
        description: 'Sweet endings to your Asian adventure',
        items: [
          {
            name: 'Mango Sticky Rice',
            description: 'Traditional Thai dessert with coconut cream and toasted sesame',
            price: '$8',
            image: '/api/placeholder/300/200',
            spicy: false,
            popular: true,
          },
          {
            name: 'Green Tea Crème Brûlée',
            description: 'French technique meets Japanese flavors',
            price: '$10',
            image: '/api/placeholder/300/200',
            spicy: false,
            popular: false,
          },
        ],
      },
    ],
  };

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % config.heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [config.heroImages.length]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
        {/* Background Image Carousel */}
        <div className="absolute inset-0 z-0">
          {config.heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-40' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`${config.restaurantName} ambiance ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/95" />
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-bounce">
          <ChefHat className="w-8 h-8 text-primary opacity-60" />
        </div>
        <div className="absolute bottom-32 right-16 animate-pulse">
          <Star className="w-6 h-6 text-accent opacity-40" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Special Offer Badge */}
          <div
            className={`inline-flex items-center px-6 py-3 rounded-full bg-primary/10 border border-primary/20 mb-8 transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <Star className="w-4 h-4 text-primary mr-2" />
            <span className="text-sm font-medium text-primary" data-editable="specialOffer">
              {config.specialOffer}
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-8xl font-bold text-foreground mb-6 transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <span
              data-editable="restaurantName"
              className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"
            >
              {config.restaurantName}
            </span>
          </h1>

          {/* Tagline */}
          <p
            className={`text-xl sm:text-2xl lg:text-3xl text-muted-foreground mb-8 transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <span data-editable="tagline">{config.tagline}</span>
          </p>

          {/* Description */}
          <p
            className={`text-lg text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed transition-all duration-1000 delay-400 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <span data-editable="description">{config.description}</span>
          </p>

          {/* Rating */}
          <div
            className={`flex items-center justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-foreground font-semibold" data-editable="rating">
              {config.rating}
            </span>
            <span className="text-muted-foreground">
              (<span data-editable="reviewCount">{config.reviewCount}</span> reviews)
            </span>
          </div>

          {/* Restaurant Info */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-8 mb-12 text-muted-foreground transition-all duration-1000 delay-550 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{config.restaurantInfo.hours}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{config.restaurantInfo.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span className="text-sm">{config.restaurantInfo.phone}</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 transition-all duration-1000 delay-600 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <Button
              onClick={() => scrollToSection(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              size="lg"
              className="group px-8 py-4 text-lg hover:scale-105 transition-all duration-300"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              onClick={() => scrollToSection(config.secondaryCtaHref)}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg hover:scale-105 transition-all duration-300"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>

            <button className="group inline-flex items-center px-6 py-4 text-foreground hover:text-primary transition-colors duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-3 group-hover:bg-primary/20 transition-colors">
                <Play className="w-5 h-5 text-primary ml-1" />
              </div>
              <span data-editable="videoText" className="font-medium">
                {config.videoText}
              </span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <div
            className={`animate-bounce transition-all duration-1000 delay-700 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
              <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {config.heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex ? 'bg-primary w-8' : 'bg-muted-foreground/50'
              }`}
              aria-label={`View image ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Menu</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover authentic flavors from across Asia, crafted with passion and served with
              elegance
            </p>
          </div>

          {/* Menu Categories */}
          {config.menuCategories.map((category, categoryIndex) => (
            <div key={category.id} className="mb-20">
              {/* Category Header */}
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-foreground mb-4">{category.name}</h3>
                <p className="text-lg text-muted-foreground">{category.description}</p>
              </div>

              {/* Menu Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, itemIndex) => (
                  <Card
                    key={itemIndex}
                    className="group hover:shadow-lg transition-all duration-300 overflow-hidden"
                  >
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        {item.popular && (
                          <Badge className="bg-primary text-primary-foreground">Popular</Badge>
                        )}
                        {item.spicy && <Badge variant="destructive">Spicy 🌶️</Badge>}
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge variant="secondary" className="text-lg font-bold">
                          {item.price}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h4 className="text-xl font-semibold text-foreground mb-3">{item.name}</h4>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}

          {/* Menu CTA */}
          <div className="text-center mt-16">
            <Button size="lg" className="px-8 py-4 text-lg">
              View Full Menu
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
