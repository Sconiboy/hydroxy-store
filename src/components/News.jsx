import { useState } from 'react'
import { Calendar, Clock, User, ArrowRight, Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'

const News = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Sample news articles
  const newsArticles = [
    {
      id: 1,
      title: 'New Research Reveals Enhanced Benefits of 7-Hydroxy Compounds',
      excerpt: 'Recent clinical studies demonstrate significant improvements in bioavailability and efficacy of 7-hydroxy formulations.',
      content: 'A comprehensive study published in the Journal of Natural Products has revealed groundbreaking insights into the enhanced benefits of 7-hydroxy compounds. The research, conducted over 12 months with 500 participants, shows remarkable improvements in absorption rates and overall efficacy compared to traditional formulations.',
      author: 'Dr. Sarah Mitchell',
      date: '2025-09-25',
      category: 'research',
      readTime: '5 min read',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      id: 2,
      title: 'Quality Assurance: Our Lab Testing Process Explained',
      excerpt: 'Learn about our rigorous testing procedures that ensure every product meets the highest quality standards.',
      content: 'At HydroxyStore, quality is our top priority. Our state-of-the-art laboratory facility employs advanced testing methodologies including HPLC analysis, heavy metal screening, and microbiological testing. Every batch undergoes comprehensive quality control measures before reaching our customers.',
      author: 'Quality Team',
      date: '2025-09-20',
      category: 'quality',
      readTime: '3 min read',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 3,
      title: 'Sustainable Sourcing: Our Commitment to Environmental Responsibility',
      excerpt: 'Discover how we partner with ethical suppliers to ensure sustainable and responsible sourcing practices.',
      content: 'Environmental responsibility is at the core of our business philosophy. We work exclusively with suppliers who adhere to sustainable harvesting practices and maintain ecological balance. Our supply chain is fully traceable, ensuring transparency from source to shelf.',
      author: 'Sustainability Team',
      date: '2025-09-15',
      category: 'sustainability',
      readTime: '4 min read',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 4,
      title: 'Product Innovation: Introducing Our New Extract Line',
      excerpt: 'Announcing the launch of our premium concentrated extract series with enhanced potency and purity.',
      content: 'We are excited to introduce our new line of concentrated extracts, featuring advanced extraction techniques that preserve the full spectrum of beneficial compounds. These products represent the pinnacle of our research and development efforts.',
      author: 'Product Development',
      date: '2025-09-10',
      category: 'products',
      readTime: '6 min read',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      id: 5,
      title: 'Customer Success Stories: Real Results from Real People',
      excerpt: 'Read testimonials and success stories from customers who have experienced positive results with our products.',
      content: 'Our customers are at the heart of everything we do. Here are some inspiring stories from individuals who have incorporated our 7-hydroxy products into their wellness routines and experienced remarkable results.',
      author: 'Customer Relations',
      date: '2025-09-05',
      category: 'testimonials',
      readTime: '7 min read',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 6,
      title: 'Industry Regulations: Staying Compliant in a Changing Landscape',
      excerpt: 'Understanding the evolving regulatory environment and how we ensure full compliance with all applicable laws.',
      content: 'The regulatory landscape for natural products continues to evolve. We maintain close relationships with regulatory bodies and legal experts to ensure our products and practices remain fully compliant with all applicable regulations.',
      author: 'Legal Team',
      date: '2025-08-30',
      category: 'regulatory',
      readTime: '5 min read',
      image: '/api/placeholder/400/250',
      featured: false
    }
  ]

  const categories = [
    { id: 'all', name: 'All Articles', count: newsArticles.length },
    { id: 'research', name: 'Research', count: newsArticles.filter(a => a.category === 'research').length },
    { id: 'quality', name: 'Quality', count: newsArticles.filter(a => a.category === 'quality').length },
    { id: 'products', name: 'Products', count: newsArticles.filter(a => a.category === 'products').length },
    { id: 'sustainability', name: 'Sustainability', count: newsArticles.filter(a => a.category === 'sustainability').length }
  ]

  const filteredArticles = newsArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredArticles = newsArticles.filter(article => article.featured)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const getCategoryColor = (category) => {
    const colors = {
      research: 'bg-blue-100 text-blue-800',
      quality: 'bg-green-100 text-green-800',
      products: 'bg-purple-100 text-purple-800',
      sustainability: 'bg-emerald-100 text-emerald-800',
      testimonials: 'bg-orange-100 text-orange-800',
      regulatory: 'bg-gray-100 text-gray-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            News & Updates
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Stay informed about the latest developments in 7-hydroxy research, 
            product innovations, and industry insights.
          </p>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-8">Featured Articles</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <Card key={article.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="aspect-video bg-muted flex items-center justify-center">
                    <div className="text-muted-foreground">Featured Article Image</div>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getCategoryColor(article.category)}>
                        {article.category}
                      </Badge>
                      <span className="text-sm text-muted-foreground">Featured</span>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {article.title}
                    </CardTitle>
                    <CardDescription>{article.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {article.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(article.date)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {article.readTime}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search and Filter */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="text-sm"
                >
                  {category.name} ({category.count})
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8">
            {selectedCategory === 'all' ? 'All Articles' : 
             categories.find(c => c.id === selectedCategory)?.name || 'Articles'}
          </h2>
          
          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No articles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <Card key={article.id} className="group hover:shadow-lg transition-shadow">
                  <CardHeader className="p-0">
                    <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                      <div className="text-muted-foreground text-sm">Article Image</div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getCategoryColor(article.category)} variant="secondary">
                        {article.category}
                      </Badge>
                      {article.featured && (
                        <Badge variant="default" className="text-xs">Featured</Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="text-sm mb-3">
                      {article.excerpt}
                    </CardDescription>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {article.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(article.date)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Read Article
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest news, research updates, 
            and product announcements directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input placeholder="Enter your email address" className="flex-1" />
            <Button>Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default News
