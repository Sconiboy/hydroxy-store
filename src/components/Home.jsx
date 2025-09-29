import { useState } from 'react'
import { ShoppingCart, Plus, Minus, Star, X } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'

const Home = ({ cartItems, setCartItems, isCartOpen, setIsCartOpen }) => {
  // Sample product data
  const products = [
    {
      id: 1,
      name: '7-Hydroxy Tablets - Premium Grade',
      price: 49.99,
      image: '/src/assets/tablets.jpg',
      description: 'High-quality 7-hydroxy tablets for optimal wellness. Lab-tested for purity and potency. Each bottle contains 60 tablets with precise dosing.',
      rating: 4.8,
      reviews: 127,
      category: 'tablets',
      inStock: true,
      features: ['Lab-tested purity', '60 tablets per bottle', 'Premium grade quality']
    },
    {
      id: 2,
      name: '7-Hydroxy Raw Powder - Bulk',
      price: 89.99,
      image: '/src/assets/powder.jpg',
      description: 'Pure 7-hydroxy raw powder in bulk quantities. Perfect for research and custom formulations. 100g of premium quality powder.',
      rating: 4.9,
      reviews: 89,
      category: 'powder',
      inStock: true,
      features: ['100% pure powder', '100g bulk quantity', 'Research grade']
    },
    {
      id: 3,
      name: '7-Hydroxy Capsules - 60ct',
      price: 39.99,
      image: '/src/assets/capsules.jpg',
      description: 'Convenient capsule form with precise dosing. Easy to take and store. Vegetarian capsules with consistent potency.',
      rating: 4.7,
      reviews: 203,
      category: 'capsules',
      inStock: true,
      features: ['Vegetarian capsules', '60 count bottle', 'Easy to swallow']
    },
    {
      id: 4,
      name: '7-Hydroxy Extract - Concentrated',
      price: 129.99,
      image: '/src/assets/extract.webp',
      description: 'Highly concentrated extract for maximum potency. Professional grade quality with standardized alkaloid content.',
      rating: 4.9,
      reviews: 56,
      category: 'extract',
      inStock: false,
      features: ['Maximum potency', 'Standardized extract', 'Professional grade']
    }
  ]

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Premium 7-Hydroxy Products
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover our high-quality 7-hydroxy tablets and raw powder. Lab-tested for purity, 
            professionally formulated for optimal results.
          </p>
          <Button size="lg" className="text-lg px-8 py-6">
            Shop Now
          </Button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="aspect-square bg-muted rounded-t-lg overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                  <CardDescription className="text-sm mb-3">{product.description}</CardDescription>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-muted-foreground'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-2xl font-bold text-primary">${product.price}</div>
                    <Badge variant={product.inStock ? "default" : "secondary"}>
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {product.features.join(" • ")}
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button 
                    className="w-full" 
                    onClick={() => addToCart(product)}
                    disabled={!product.inStock}
                  >
                    {product.inStock ? "Add to Cart" : "Out of Stock"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News Section Preview */}
      <section id="news" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Latest News & Updates</h2>
            <p className="text-muted-foreground">Stay informed about the latest developments in 7-hydroxy research and products</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "New Research Reveals Enhanced Benefits",
                excerpt: "Recent clinical studies demonstrate significant improvements in bioavailability and efficacy of 7-hydroxy formulations.",
                date: "Sep 25, 2025"
              },
              {
                title: "Quality Assurance: Our Lab Testing Process",
                excerpt: "Learn about our rigorous testing procedures that ensure every product meets the highest quality standards.",
                date: "Sep 20, 2025"
              },
              {
                title: "Sustainable Sourcing Commitment",
                excerpt: "Discover how we partner with ethical suppliers to ensure sustainable and responsible sourcing practices.",
                date: "Sep 15, 2025"
              }
            ].map((article, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-muted-foreground text-sm">Article Image</div>
                  </div>
                  <CardTitle className="text-lg">{article.title}</CardTitle>
                  <CardDescription>{article.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">{article.date}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm">Read More</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              View All Articles
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
