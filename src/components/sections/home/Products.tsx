'use client';

import React, { useState } from 'react';
import { Star, Plus, Minus, ShoppingCart } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  isSpicy: boolean;
  isVegetarian: boolean;
  isPopular: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState<CartItem[]>([]);

  const products: Product[] = [
    {
      id: 1,
      name: 'Pad Thai Royal',
      description:
        'Traditional Thai stir-fried noodles with prawns, tofu, bean sprouts, and tamarind sauce',
      price: 18.9,
      originalPrice: 22.9,
      image: 'https://images.unsplash.com/photo-1559314809-0f31657def5e?w=400&h=300&fit=crop',
      category: 'thai',
      rating: 4.8,
      reviews: 124,
      isSpicy: true,
      isVegetarian: false,
      isPopular: true,
    },
    {
      id: 2,
      name: 'Dragon Roll Sushi',
      description:
        'Premium sushi roll with eel, cucumber, avocado, topped with fresh salmon and tobiko',
      price: 24.5,
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
      category: 'japanese',
      rating: 4.9,
      reviews: 89,
      isSpicy: false,
      isVegetarian: false,
      isPopular: true,
    },
    {
      id: 3,
      name: 'Kung Pao Chicken',
      description:
        'Szechuan-style diced chicken with peanuts, vegetables, and chili peppers in savory sauce',
      price: 16.8,
      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop',
      category: 'chinese',
      rating: 4.6,
      reviews: 156,
      isSpicy: true,
      isVegetarian: false,
      isPopular: false,
    },
    {
      id: 4,
      name: 'Vegetarian Ramen',
      description:
        'Rich miso broth with organic vegetables, bamboo shoots, nori, and soft-boiled egg',
      price: 15.9,
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
      category: 'japanese',
      rating: 4.7,
      reviews: 92,
      isSpicy: false,
      isVegetarian: true,
      isPopular: false,
    },
    {
      id: 5,
      name: 'Peking Duck',
      description:
        'Crispy roasted duck served with pancakes, cucumber, scallions, and hoisin sauce',
      price: 32.9,
      originalPrice: 38.9,
      image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop',
      category: 'chinese',
      rating: 4.9,
      reviews: 78,
      isSpicy: false,
      isVegetarian: false,
      isPopular: true,
    },
    {
      id: 6,
      name: 'Green Curry',
      description:
        'Aromatic Thai green curry with coconut milk, Thai basil, eggplant, and jasmine rice',
      price: 17.5,
      image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop',
      category: 'thai',
      rating: 4.5,
      reviews: 134,
      isSpicy: true,
      isVegetarian: true,
      isPopular: false,
    },
  ];

  const categories = [
    { id: 'all', name: 'All Dishes' },
    { id: 'thai', name: 'Thai' },
    { id: 'japanese', name: 'Japanese' },
    { id: 'chinese', name: 'Chinese' },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(product => product.category === selectedCategory);

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: number, change: number) => {
    setCart(prevCart => {
      return prevCart
        .map(item => {
          if (item.id === productId) {
            const newQuantity = item.quantity + change;
            return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
          }
          return item;
        })
        .filter(item => item.quantity > 0);
    });
  };

  const getCartItemQuantity = (productId: number) => {
    const item = cart.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            <span data-editable="title">Our Signature Menu</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">
              Discover authentic Asian flavors crafted with premium ingredients and traditional
              techniques
            </span>
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Cart Summary */}
        {getTotalItems() > 0 && (
          <div className="fixed top-4 right-4 z-50 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            <span className="font-medium">{getTotalItems()}</span>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => {
            const quantity = getCartItemQuantity(product.id);

            return (
              <div
                key={product.id}
                className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isPopular && (
                      <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                        Popular
                      </span>
                    )}
                    {product.originalPrice && (
                      <span className="bg-destructive text-destructive-foreground px-2 py-1 rounded-full text-xs font-medium">
                        Sale
                      </span>
                    )}
                  </div>

                  {/* Icons */}
                  <div className="absolute top-3 right-3 flex gap-1">
                    {product.isSpicy && (
                      <span className="bg-background/80 text-destructive p-1 rounded-full text-xs">
                        🌶️
                      </span>
                    )}
                    {product.isVegetarian && (
                      <span className="bg-background/80 text-accent-foreground p-1 rounded-full text-xs">
                        🌱
                      </span>
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-2">{product.name}</h3>

                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-muted-foreground'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-primary">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Add to Cart / Quantity Controls */}
                  {quantity === 0 ? (
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add to Cart
                    </button>
                  ) : (
                    <div className="flex items-center justify-between bg-secondary rounded-lg p-2">
                      <button
                        onClick={() => updateQuantity(product.id, -1)}
                        className="bg-background text-foreground p-2 rounded-md hover:bg-accent transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-medium text-secondary-foreground px-4">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(product.id, 1)}
                        className="bg-background text-foreground p-2 rounded-md hover:bg-accent transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No dishes found in this category.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            <span data-editable="cta-text">
              Can't find what you're looking for? Check out our full menu or make a reservation.
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
              <span data-editable="view-menu-text">View Full Menu</span>
            </button>
            <button className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
              <span data-editable="reservation-text">Make Reservation</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
