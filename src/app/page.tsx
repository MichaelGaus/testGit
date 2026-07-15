'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  BookOpen,
  Brain,
  MessageCircle,
  Play,
  Star,
  Clock,
  Users,
  ChevronRight,
  Sparkles,
  GraduationCap,
  Target,
  Trophy,
  Send,
  Bot,
  User,
  Zap,
  Heart,
  Lightbulb,
  Rocket,
  Globe,
  Code,
  Palette,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Search,
  Filter,
  Laptop,
  FileText,
  Headphones,
  Video
} from 'lucide-react'

// Course data with sample content
const courses = [
  {
    id: '1',
    title: 'Introduction to Artificial Intelligence',
    description: 'Learn the fundamentals of AI, machine learning, and neural networks. Build your first AI model from scratch.',
    category: 'programming',
    level: 'beginner',
    duration: 12,
    instructor: 'Dr. Sarah Chen',
    rating: 4.9,
    studentsCount: 15420,
    price: 0,
    thumbnail: '🤖',
    lessons: 24,
    isPublished: true,
    tags: ['AI', 'Machine Learning', 'Python']
  },
  {
    id: '2',
    title: 'Web Development Masterclass',
    description: 'Master modern web development with React, Next.js, and TypeScript. Build production-ready applications.',
    category: 'programming',
    level: 'intermediate',
    duration: 20,
    instructor: 'Alex Rivera',
    rating: 4.8,
    studentsCount: 23100,
    price: 49.99,
    thumbnail: '💻',
    lessons: 42,
    isPublished: true,
    tags: ['React', 'Next.js', 'TypeScript']
  },
  {
    id: '3',
    title: 'UI/UX Design Fundamentals',
    description: 'Create beautiful user interfaces and seamless user experiences. Learn design thinking and prototyping.',
    category: 'design',
    level: 'beginner',
    duration: 8,
    instructor: 'Emma Wilson',
    rating: 4.7,
    studentsCount: 12890,
    price: 0,
    thumbnail: '🎨',
    lessons: 16,
    isPublished: true,
    tags: ['UI/UX', 'Figma', 'Design Thinking']
  },
  {
    id: '4',
    title: 'Data Science with Python',
    description: 'Analyze data, create visualizations, and build predictive models using Python and popular libraries.',
    category: 'science',
    level: 'intermediate',
    duration: 16,
    instructor: 'Prof. James Liu',
    rating: 4.9,
    studentsCount: 18750,
    price: 79.99,
    thumbnail: '📊',
    lessons: 32,
    isPublished: true,
    tags: ['Python', 'Data Analysis', 'Pandas']
  },
  {
    id: '5',
    title: 'Business Strategy & Leadership',
    description: 'Develop strategic thinking skills and learn to lead teams effectively in modern organizations.',
    category: 'business',
    level: 'advanced',
    duration: 10,
    instructor: 'Michael Brown',
    rating: 4.6,
    studentsCount: 8920,
    price: 99.99,
    thumbnail: '💼',
    lessons: 20,
    isPublished: true,
    tags: ['Leadership', 'Strategy', 'Management']
  },
  {
    id: '6',
    title: 'Spanish for Beginners',
    description: 'Start your Spanish learning journey with interactive lessons and real-world conversations.',
    category: 'language',
    level: 'beginner',
    duration: 15,
    instructor: 'Maria Garcia',
    rating: 4.8,
    studentsCount: 31200,
    thumbnail: '🌍',
    lessons: 30,
    isPublished: true,
    tags: ['Spanish', 'Language', 'Conversation'],
    price: 0
  }
]

const categories = [
  { name: 'Programming', icon: Code, count: 42, color: 'bg-red-600' },
  { name: 'Design', icon: Palette, count: 28, color: 'bg-slate-800' },
  { name: 'Business', icon: TrendingUp, count: 35, color: 'bg-red-700' },
  { name: 'Science', icon: Lightbulb, count: 24, color: 'bg-slate-700' },
  { name: 'Language', icon: Globe, count: 18, color: 'bg-red-800' },
]

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Learning',
    description: 'Personalized learning paths adapted to your pace and style'
  },
  {
    icon: MessageCircle,
    title: '24/7 AI Tutor',
    description: 'Get instant answers to your questions anytime, anywhere'
  },
  {
    icon: Target,
    title: 'Smart Assessments',
    description: 'Adaptive quizzes that adjust to your knowledge level'
  },
  {
    icon: Trophy,
    title: 'Track Progress',
    description: 'Visualize your achievements and stay motivated'
  }
]

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your AI tutor 🎓 I'm here to help you learn anything you want. Ask me questions about any topic, and I'll explain it in a way that's easy to understand. What would you like to learn today?",
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: inputValue, context: 'education' })
      })

      if (!response.ok) throw new Error('Failed to get response')

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply || 'I apologize, but I couldn\'t process that. Please try again.',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again in a moment.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage()
    }
  }

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-slate-900">Zedskillz</span>
              <span className="text-red-600"> Hub</span>
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#courses" className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors">Courses</a>
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors">Features</a>
            <a href="#categories" className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors">Categories</a>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
            >
              <MessageCircle className="h-4 w-4" />
              AI Tutor
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-slate-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-white p-4 space-y-3">
            <a href="#courses" className="block text-sm font-medium text-slate-600 hover:text-red-600">Courses</a>
            <a href="#features" className="block text-sm font-medium text-slate-600 hover:text-red-600">Features</a>
            <a href="#categories" className="block text-sm font-medium text-slate-600 hover:text-red-600">Categories</a>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full gap-2 border-red-200 text-red-600"
              onClick={() => setIsChatOpen(true)}
            >
              <MessageCircle className="h-4 w-4" />
              AI Tutor
            </Button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-black">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-40 right-40 w-64 h-64 bg-white rounded-full mix-blend-screen filter blur-3xl opacity-5" />
        </div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="px-4 py-2 text-sm gap-2 bg-red-500/20 text-red-300 border-red-500/30">
              <Sparkles className="h-4 w-4" />
              Powered by Artificial Intelligence
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
              Master New Skills at{' '}
              <span className="bg-gradient-to-r from-red-400 via-red-500 to-orange-400 bg-clip-text text-transparent">
                Zedskillz Hub
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Experience personalized learning like never before. Our AI tutor adapts to your style, 
              answers your questions 24/7, and guides you through courses designed by world-class instructors.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gap-2 text-lg px-8 h-14 bg-red-600 hover:bg-red-700 text-white font-semibold" onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}>
                <BookOpen className="h-5 w-5" />
                Explore Courses
              </Button>
              <Button size="lg" variant="outline" className="gap-2 text-lg px-8 h-14 border-white/30 text-white hover:bg-white/10 hover:text-white" onClick={() => setIsChatOpen(true)}>
                <Bot className="h-5 w-5" />
                Try AI Tutor
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 pt-8">
              <div className="flex items-center gap-2 text-slate-400">
                <Users className="h-5 w-5 text-red-400" />
                <span className="font-semibold text-white">100K+</span> Active Learners
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <BookOpen className="h-5 w-5 text-red-400" />
                <span className="font-semibold text-white">500+</span> Courses
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-white">4.9</span> Average Rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Why Choose Zedskillz Hub?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our platform combines cutting-edge AI technology with proven teaching methodologies 
              to deliver an unparalleled learning experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white shadow-sm hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-red-500/25">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg text-slate-900">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Explore Categories</h2>
            <p className="text-slate-600">Find the perfect course for your learning goals</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(category.name.toLowerCase())}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  selectedCategory === category.name.toLowerCase()
                    ? 'border-red-500 bg-red-50 shadow-md'
                    : 'border-slate-200 bg-white hover:border-red-200 hover:bg-slate-50'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center mx-auto mb-3`}>
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-sm text-slate-900">{category.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{category.count} courses</p>
              </button>
            ))}
            <button
              onClick={() => setSelectedCategory('all')}
              className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                selectedCategory === 'all'
                  ? 'border-red-500 bg-red-50 shadow-md'
                  : 'border-slate-200 bg-white hover:border-red-200 hover:bg-slate-50'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-black flex items-center justify-center mx-auto mb-3">
                <Filter className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-sm text-slate-900">All Courses</h3>
              <p className="text-xs text-slate-500 mt-1">Browse all</p>
            </button>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-slate-900">Featured Courses</h2>
              <p className="text-slate-600">
                {selectedCategory === 'all' 
                  ? 'Discover our most popular courses across all categories'
                  : `Showing ${filteredCourses.length} courses in ${selectedCategory}`
                }
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-slate-400" />
              <Input placeholder="Search courses..." className="max-w-xs focus:border-red-500" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white shadow-sm hover:-translate-y-1">
                <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center overflow-hidden">
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">{course.thumbnail}</span>
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-slate-700 capitalize">
                      {course.level}
                    </Badge>
                  </div>
                  {course.price === 0 && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white">Free</Badge>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </div>
                
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {course.tags.map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs border-slate-200 text-slate-600">{tag}</Badge>
                    ))}
                  </div>
                  <CardTitle className="line-clamp-2 group-hover:text-red-600 transition-colors text-slate-900">
                    {course.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2 text-slate-600">{course.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="pb-3">
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {course.duration}h
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {course.lessons} lessons
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {course.rating}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs bg-slate-100 text-slate-700">{course.instructor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-slate-600">{course.instructor}</span>
                    </div>
                    <span className="font-bold text-lg text-slate-900">
                      {course.price === 0 ? 'Free' : `$${course.price}`}
                    </span>
                  </div>
                </CardContent>
                
                <CardFooter className="pt-3 border-t border-slate-100">
                  <Button className="w-full gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold">
                    <Play className="h-4 w-4" />
                    Start Learning
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section - Company Colors */}
      <section className="py-20 bg-gradient-to-r from-red-600 via-red-700 to-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold">100K+</div>
              <div className="text-white/80">Active Students</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold">500+</div>
              <div className="text-white/80">Expert Courses</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold">50+</div>
              <div className="text-white/80">World Instructors</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold">4.9★</div>
              <div className="text-white/80">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">How It Works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Start your learning journey in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto relative">
                <Search className="h-8 w-8 text-red-600" />
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center text-sm font-bold">1</div>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Find Your Course</h3>
              <p className="text-slate-600">Browse our extensive catalog or use our AI to recommend the perfect course for your goals.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto relative">
                <Zap className="h-8 w-8 text-red-600" />
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center text-sm font-bold">2</div>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Learn at Your Pace</h3>
              <p className="text-slate-600">Watch video lessons, complete exercises, and get instant feedback from our AI tutor.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto relative">
                <Trophy className="h-8 w-8 text-red-600" />
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center text-sm font-bold">3</div>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Achieve Mastery</h3>
              <p className="text-slate-600">Earn certificates, track your progress, and showcase your new skills to the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Dark Theme with Red Accent */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden border-0 shadow-2xl bg-gradient-to-r from-slate-900 via-black to-slate-900 text-white">
            <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
              <div className="space-y-6">
                <Badge variant="secondary" className="bg-red-500/20 text-red-400 border-red-500/30">
                  <Rocket className="h-3 w-3 mr-1" />
                  Start Today
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Ready to Transform Your Learning Experience?
                </h2>
                <p className="text-slate-400 text-lg">
                  Join thousands of learners who are already using AI to accelerate their education. 
                  Get started for free today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-red-600 text-white hover:bg-red-700 font-semibold gap-2">
                    Get Started Free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white gap-2" onClick={() => setIsChatOpen(true)}>
                    <MessageCircle className="h-4 w-4" />
                    Chat with AI
                  </Button>
                </div>
              </div>
              
              <div className="hidden md:flex items-center justify-center">
                <div className="relative">
                  <div className="w-64 h-64 rounded-full bg-gradient-to-br from-red-500/20 to-red-600/20 animate-pulse" />
                  <div className="absolute inset-4 rounded-full bg-gradient-to-br from-red-500/30 to-orange-500/30 animate-pulse delay-500" />
                  <div className="absolute inset-8 rounded-full bg-gradient-to-br from-red-500/10 to-white/5 flex items-center justify-center">
                    <Brain className="h-24 w-24 text-red-400" />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer - Black with Red Accents */}
      <footer className="mt-auto bg-black text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4 col-span-2 md:col-span-1">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">
                  <span className="text-white">Zedskillz</span>
                  <span className="text-red-500"> Hub</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm">
                Empowering learners worldwide with AI-powered education.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Platform</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-red-400 transition-colors">Browse Courses</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Learning Paths</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Certificates</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">For Business</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-red-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-red-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <Separator className="bg-slate-800 mb-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>&copy; 2024 Zedskillz Hub. All rights reserved.</p>
            <p>Made with <Heart className="inline h-4 w-4 text-red-500 fill-red-500" /> and AI</p>
          </div>
        </div>
      </footer>

      {/* AI Chat Widget - Red Theme */}
      <div className={`fixed inset-y-0 right-0 w-full sm:w-[400px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Chat Header - Red Gradient */}
          <div className="p-4 border-b bg-gradient-to-r from-red-600 to-red-700 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">AI Tutor</h3>
                  <p className="text-xs text-white/80 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Online & Ready to Help
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={() => setIsChatOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Chat Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarFallback className={message.role === 'user' ? 'bg-red-600 text-white' : 'bg-slate-800 text-white'}>
                      {message.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user' 
                      ? 'bg-red-600 text-white rounded-tr-none' 
                      : 'bg-slate-100 text-slate-900 rounded-tl-none'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p className={`text-xs mt-2 ${message.role === 'user' ? 'text-white/70' : 'text-slate-500'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex gap-3">
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarFallback className="bg-slate-800 text-white">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-slate-100 rounded-2xl rounded-tl-none px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-100" />
                      <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Quick Actions */}
          <div className="px-4 py-2 border-t bg-slate-50">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['Explain a concept', 'Quiz me', 'Suggest a course'].map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="secondary"
                  size="sm"
                  className="whitespace-nowrap text-xs bg-white border-slate-200 text-slate-700 hover:bg-red-50 hover:border-red-200 hover:text-red-600"
                  onClick={() => setInputValue(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t">
            <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="flex gap-2">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                disabled={isLoading}
                className="flex-1 focus:border-red-500"
              />
              <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()} className="bg-red-600 hover:bg-red-700">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Chat Toggle Button (when closed) - Red Theme */}
      {!isChatOpen && (
        <Button
          size="lg"
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-40 gap-2 bg-red-600 hover:bg-red-700 text-white"
          onClick={() => setIsChatOpen(true)}
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse" />
        </Button>
      )}

      {/* Overlay when chat is open on mobile */}
      {isChatOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 sm:hidden"
          onClick={() => setIsChatOpen(false)}
        />
      )}
    </div>
  )
}
