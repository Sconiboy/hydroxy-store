import { useState } from 'react'
import { Calendar, Clock, User, ArrowRight, Search, Filter, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'

const News = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Real news articles about 7-hydroxymitragynine dangers
  const newsArticles = [
    {
      id: 1,
      title: 'The Perilous Rise of 7-Hydroxymitragynine: A Deep Dive into a Potent, Unregulated Opioid',
      excerpt: 'A new and dangerous player has emerged in the landscape of psychoactive substances. 7-hydroxymitragynine (7-OH) is a potent opioid being sold in concentrated forms with alarming accessibility, carrying significant risks including addiction, severe health complications, and death.',
      content: 'Scientific studies reveal that 7-OH is a powerful mu-opioid receptor agonist with up to 13 times the potency of morphine. The FDA has issued stark warnings about concentrated 7-OH products.',
      author: 'Manus AI',
      date: '2025-10-22',
      category: 'dangers',
      readTime: '8 min read',
      image: '/api/placeholder/400/250',
      featured: true,
      url: '/articles/dangers-of-7-hydroxymitragynine.html'
    },
    {
      id: 2,
      title: 'Navigating the Legal Labyrinth: The Shifting Regulatory Landscape of 7-Hydroxymitragynine',
      excerpt: 'As 7-hydroxymitragynine continues to appear in concentrated forms across the United States, federal and state authorities are scrambling to address the legal and regulatory vacuum. This article explores the complex and rapidly evolving legal status of 7-OH.',
      content: 'In July 2025, the FDA formally recommended that the DEA classify 7-OH as a Schedule I controlled substance. The legal status varies widely across states, creating confusion.',
      author: 'Manus AI',
      date: '2025-10-22',
      category: 'legal',
      readTime: '7 min read',
      image: '/api/placeholder/400/250',
      featured: true,
      url: '/articles/legal-status-7-hydroxymitragynine.html'
    },
    {
      id: 3,
      title: 'FDA Issues Urgent Warning: 7-OH Products Pose Serious Health Risks',
      excerpt: 'The U.S. Food and Drug Administration has issued consumer warnings about products containing 7-hydroxymitragynine, citing reports of addiction, seizures, and withdrawal symptoms.',
      content: 'The FDA has received numerous reports of harmful effects including addiction, anxiety, depression, gastrointestinal distress, insomnia, and seizures from 7-OH products.',
      author: 'FDA Consumer Updates',
      date: '2025-07-29',
      category: 'health',
      readTime: '5 min read',
      image: '/api/placeholder/400/250',
      featured: false,
      url: 'https://www.fda.gov/consumers/consumer-updates/products-containing-7-oh-can-cause-serious-harm'
    },
    {
      id: 4,
      title: 'Texas Reports Surge in 7-OH Exposures: 192 Cases in 2025',
      excerpt: 'Texas Department of State Health Services warns of dramatic increase in 7-hydroxymitragynine exposures, with 11 patients requiring hospitalization from concentrated products.',
      content: 'Texas Poison Center Network received 192 reports of kratom/7-OH exposures in 2025, nearly double the 2024 total. Studies show 7-OH has up to 13 times the potency of morphine.',
      author: 'Texas DSHS',
      date: '2025-09-02',
      category: 'health',
      readTime: '6 min read',
      image: '/api/placeholder/400/250',
      featured: false,
      url: 'https://www.dshs.texas.gov/news-alerts/serious-illnesses-associated-7-oh-use'
    },
    {
      id: 5,
      title: 'Los Angeles County Links 6 Fatal Overdoses to Synthetic 7-OH',
      excerpt: 'LA County Public Health identifies six fatal overdoses tied to 7-hydroxymitragynine, with victims aged 18-40. Alcohol was present in many cases, dramatically increasing risk.',
      content: 'The County Medical Examiner identified fatal overdoses in otherwise healthy individuals. Dr. Gary Tsai states: "The safest thing to do is avoid using 7-OH and kratom-related products all together."',
      author: 'LA County Public Health',
      date: '2025-10-10',
      category: 'deaths',
      readTime: '5 min read',
      image: '/api/placeholder/400/250',
      featured: true,
      url: 'http://publichealth.lacounty.gov/phcommon/public/media/mediapubhpdetail.cfm?prid=5156'
    },
    {
      id: 6,
      title: 'Scientific Research: 7-Hydroxymitragynine Shows Potent Opioid Activity',
      excerpt: 'Peer-reviewed research published in ACS Central Science reveals 7-OH is an active metabolite of mitragynine with significantly greater mu-opioid receptor potency.',
      content: 'Research demonstrates 7-OH has high binding affinity for mu-opioid receptors (Ki = 7.2-70 nM) and produces respiratory depression, physical dependence, and withdrawal symptoms.',
      author: 'Kruegel et al.',
      date: '2019-05-29',
      category: 'research',
      readTime: '10 min read',
      image: '/api/placeholder/400/250',
      featured: false,
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6598159/'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Articles', count: newsArticles.length },
    { id: 'dangers', name: 'Dangers', count: newsArticles.filter(a => a.category === 'dangers').length },
    { id: 'legal', name: 'Legal', count: newsArticles.filter(a => a.category === 'legal').length },
    { id: 'health', name: 'Health', count: newsArticles.filter(a => a.category === 'health').length },
    { id: 'deaths', name: 'Fatal Cases', count: newsArticles.filter(a => a.category === 'deaths').length },
    { id: 'research', name: 'Research', count: newsArticles.filter(a => a.category === 'research').length }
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
      dangers: 'bg-red-100 text-red-800',
      legal: 'bg-blue-100 text-blue-800',
      health: 'bg-orange-100 text-orange-800',
      deaths: 'bg-gray-900 text-white',
      research: 'bg-purple-100 text-purple-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-red-900">
            7-Hydroxymitragynine News & Alerts
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Stay informed about the latest warnings, research, and regulatory actions concerning 
            7-hydroxymitragynine (7-OH) - a potent, unregulated opioid posing serious public health risks.
          </p>
          <div className="bg-red-100 border-l-4 border-red-500 p-4 max-w-2xl mx-auto text-left">
            <p className="text-red-800 font-semibold">
              ⚠️ Public Health Warning: The FDA has recommended classifying 7-OH as a Schedule I controlled substance due to its potent opioid properties and significant abuse liability.
            </p>
          </div>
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
                  <div className="aspect-video bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center">
                    <div className="text-red-600 font-semibold text-lg">⚠️ Important Health Information</div>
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
                    <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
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
                    <Button 
                      variant="outline" 
                      className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      onClick={() => window.open(article.url, article.url.startsWith('http') ? '_blank' : '_self')}
                    >
                      Read Full Article
                      {article.url.startsWith('http') ? <ExternalLink className="ml-2 h-4 w-4" /> : <ArrowRight className="ml-2 h-4 w-4" />}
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
                <Card key={article.id} className="group hover:shadow-lg transition-shadow flex flex-col">
                  <CardHeader className="p-0">
                    <div className="aspect-video bg-gradient-to-br from-red-50 to-orange-50 rounded-t-lg flex items-center justify-center">
                      <div className="text-red-600 font-semibold">⚠️ Health Alert</div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 flex-grow">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getCategoryColor(article.category)} variant="secondary">
                        {article.category}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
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
                    <Button 
                      variant="ghost" 
                      className="w-full group-hover:bg-primary/10"
                      onClick={() => window.open(article.url, article.url.startsWith('http') ? '_blank' : '_self')}
                    >
                      Read Article
                      {article.url.startsWith('http') ? <ExternalLink className="ml-2 h-4 w-4" /> : <ArrowRight className="ml-2 h-4 w-4" />}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Important Resources Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Important Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">FDA Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Official FDA warnings and guidance on 7-OH products
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => window.open('https://www.fda.gov/news-events/public-health-focus/fda-and-kratom', '_blank')}
                >
                  Visit FDA <ExternalLink className="ml-2 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Poison Control</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  24/7 emergency assistance for exposures
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => window.open('tel:1-800-222-1222', '_self')}
                >
                  Call 1-800-222-1222
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Report Adverse Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Report harmful effects to FDA MedWatch
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => window.open('https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program', '_blank')}
                >
                  Report Now <ExternalLink className="ml-2 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

export default News

