import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Star, Users, TrendingUp, Shield, CheckCircle, Phone, CreditCard, ArrowLeft, MessageCircle } from 'lucide-react'
import facebookLogo from './assets/facebook-logo.png'
import instagramLogo from './assets/instagram-logo.png'
import telegramLogo from './assets/telegram-logo.png'
import tiktokLogo from './assets/tiktok-logo.png'
import facebookTestimonial from './assets/facebook_testimonial.png'
import instagramTestimonial from './assets/instagram_testimonial.png'
import telegramTestimonial from './assets/telegram_testimonial.png'
import tiktokTestimonial from './assets/tiktok_testimonial.png'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedPlatform, setSelectedPlatform] = useState('')
  const [selectedService, setSelectedService] = useState('')
  const [orderForm, setOrderForm] = useState({
    username: '',
    quantity: '',
    package: '',
    paymentMethod: ''
  })

  // Données des packages avec prix détaillés
  const packageOptions = [
    { quantity: 100, price: 1000, popular: false },
    { quantity: 250, price: 2200, popular: false },
    { quantity: 500, price: 4000, popular: true },
    { quantity: 1000, price: 7500, popular: false },
    { quantity: 2000, price: 12000, popular: false },
    { quantity: 3000, price: 15500, popular: false },
    { quantity: 5000, price: 22000, popular: true },
    { quantity: 6000, price: 25500, popular: false }
  ]

  const platforms = [
    {
      name: 'Facebook',
      logo: facebookLogo,
      color: 'bg-blue-600',
      testimonial: facebookTestimonial,
      services: [
        { 
          id: 'facebook-followers', 
          name: 'Followers/Likes', 
          description: 'Augmentation de followers et likes authentiques',
          type: 'followers'
        },
        { 
          id: 'facebook-page', 
          name: 'Gestion de Page', 
          description: 'Gestion professionnelle de votre page Facebook',
          type: 'management'
        },
        { 
          id: 'facebook-ads', 
          name: 'Publicité Ciblée', 
          description: 'Campagnes publicitaires optimisées',
          type: 'advertising'
        },
        { 
          id: 'facebook-monetization', 
          name: 'Monétisation', 
          description: 'Stratégies de monétisation de contenu',
          type: 'monetization'
        }
      ]
    },
    {
      name: 'Instagram',
      logo: instagramLogo,
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      testimonial: instagramTestimonial,
      services: [
        { 
          id: 'instagram-followers', 
          name: 'Abonnés Organiques', 
          description: 'Croissance d\'abonnés authentiques et engagés',
          type: 'followers'
        },
        { 
          id: 'instagram-likes', 
          name: 'Likes Posts', 
          description: 'Boost de likes sur vos publications',
          type: 'likes'
        },
        { 
          id: 'instagram-views', 
          name: 'Vues Stories/Reels', 
          description: 'Augmentation des vues sur stories et reels',
          type: 'views'
        },
        { 
          id: 'instagram-comments', 
          name: 'Commentaires', 
          description: 'Commentaires authentiques sur vos posts',
          type: 'comments'
        }
      ]
    },
    {
      name: 'Telegram',
      logo: telegramLogo,
      color: 'bg-blue-500',
      testimonial: telegramTestimonial,
      services: [
        { 
          id: 'telegram-members', 
          name: 'Membres Chaînes', 
          description: 'Augmentation de membres pour vos chaînes',
          type: 'members'
        },
        { 
          id: 'telegram-views', 
          name: 'Vues Messages', 
          description: 'Boost des vues sur vos messages',
          type: 'views'
        },
        { 
          id: 'telegram-reactions', 
          name: 'Réactions', 
          description: 'Réactions sur vos publications',
          type: 'reactions'
        },
        { 
          id: 'telegram-shares', 
          name: 'Partages', 
          description: 'Augmentation des partages de contenu',
          type: 'shares'
        }
      ]
    },
    {
      name: 'TikTok',
      logo: tiktokLogo,
      color: 'bg-black',
      testimonial: tiktokTestimonial,
      services: [
        { 
          id: 'tiktok-followers', 
          name: 'Followers', 
          description: 'Croissance rapide de followers TikTok',
          type: 'followers'
        },
        { 
          id: 'tiktok-likes', 
          name: 'Likes Vidéos', 
          description: 'Likes sur vos vidéos TikTok',
          type: 'likes'
        },
        { 
          id: 'tiktok-views', 
          name: 'Vues Vidéos', 
          description: 'Boost de vues sur vos vidéos',
          type: 'views'
        },
        { 
          id: 'tiktok-shares', 
          name: 'Partages', 
          description: 'Augmentation des partages de vidéos',
          type: 'shares'
        }
      ]
    }
  ]

  const testimonials = [
    { 
      name: 'Marie K.', 
      platform: 'Instagram', 
      result: '+5000 abonnés en 2 semaines', 
      rating: 5,
      image: instagramTestimonial,
      details: 'Croissance organique exceptionnelle'
    },
    { 
      name: 'Jean P.', 
      platform: 'Facebook', 
      result: 'Page monétisée avec succès', 
      rating: 5,
      image: facebookTestimonial,
      details: '+10K likes et engagement élevé'
    },
    { 
      name: 'Sarah L.', 
      platform: 'TikTok', 
      result: 'Vidéo virale 100K vues', 
      rating: 5,
      image: tiktokTestimonial,
      details: '+5000 followers en 1 semaine'
    },
    { 
      name: 'Ahmed M.', 
      platform: 'Telegram', 
      result: '+10K membres chaîne', 
      rating: 5,
      image: telegramTestimonial,
      details: 'Croissance constante et engagement'
    }
  ]

  const handleServiceClick = (platform, service) => {
    setSelectedPlatform(platform)
    setSelectedService(service)
    setCurrentPage('service-details')
  }

  const handleOrderSubmit = (e) => {
    e.preventDefault()
    alert('Commande enregistrée! IMPORTANT: Contactez maintenant notre assistance WhatsApp au 695-460-340 pour confirmer votre commande et recevoir les instructions de paiement.')
  }

  const getServiceTypeLabel = (type) => {
    const labels = {
      followers: 'Abonnés/Followers',
      likes: 'Likes/J\'aime',
      views: 'Vues',
      members: 'Membres',
      comments: 'Commentaires',
      reactions: 'Réactions',
      shares: 'Partages',
      management: 'Gestion',
      advertising: 'Publicité',
      monetization: 'Monétisation'
    }
    return labels[type] || type
  }

  if (currentPage === 'service-details' && selectedPlatform && selectedService) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* Header */}
        <header className="bg-white shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button 
                  variant="ghost" 
                  onClick={() => setCurrentPage('home')}
                  className="mr-4"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  SocialBoost Pro
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <MessageCircle className="w-5 h-5 text-green-600" />
                <span className="text-green-600 font-semibold"><a href="https://wa.me/237695460340?text=Bonjour%2C%20je%20souhaite%20plus%20d%27informations%20sur%20vos%20services." target="_blank" rel="noopener noreferrer">WhatsApp: 695-460-340</a></span>
              </div>
            </div>
          </div>
        </header>

        {/* Service Details Page */}
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Service Header */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <img src={selectedPlatform.logo} alt={selectedPlatform.name} className="w-16 h-16 mr-4" />
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">{selectedPlatform.name}</h2>
                  <p className="text-xl text-gray-600">{selectedService.name}</p>
                </div>
              </div>
              <p className="text-gray-600 max-w-2xl mx-auto">{selectedService.description}</p>
            </div>

            {/* Package Options */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
                Choisissez votre package {getServiceTypeLabel(selectedService.type)}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {packageOptions.map((pkg, index) => (
                  <Card key={index} className={`relative hover:shadow-xl transition-shadow duration-300 ${pkg.popular ? 'ring-2 ring-blue-500' : ''}`}>
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-blue-500 text-white">Populaire</Badge>
                      </div>
                    )}
                    <CardHeader className="text-center pb-2">
                      <CardTitle className="text-2xl font-bold text-blue-600">
                        {pkg.quantity.toLocaleString()}
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {getServiceTypeLabel(selectedService.type)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="text-3xl font-bold text-gray-800 mb-4">
                        {pkg.price.toLocaleString()} F
                      </div>
                      <div className="text-sm text-gray-600 mb-4">
                        {(pkg.price / pkg.quantity).toFixed(1)} F par {getServiceTypeLabel(selectedService.type).toLowerCase()}
                      </div>
                      <Button 
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        onClick={() => {
                          setOrderForm({
                            ...orderForm,
                            package: `${pkg.quantity} ${getServiceTypeLabel(selectedService.type)} - ${pkg.price} F`
                          })
                          setCurrentPage('order-form')
                        }}
                      >
                        Commander
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <h4 className="text-xl font-bold text-gray-800 mb-4">✅ Ce que vous obtenez :</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Livraison progressive (24-72h)</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Comptes authentiques et actifs</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Garantie de remplacement</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Support WhatsApp 24/7</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Pas de mot de passe requis</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Résultats permanents</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (currentPage === 'order-form') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* Header */}
        <header className="bg-white shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button 
                  variant="ghost" 
                  onClick={() => setCurrentPage('service-details')}
                  className="mr-4"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  SocialBoost Pro
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <MessageCircle className="w-5 h-5 text-green-600" />
                <span className="text-green-600 font-semibold"><a href="https://wa.me/237695460340?text=Bonjour%2C%20je%20souhaite%20plus%20d%27informations%20sur%20vos%20services." target="_blank" rel="noopener noreferrer">WhatsApp: 695-460-340</a></span>
              </div>
            </div>
          </div>
        </header>

        {/* Order Form */}
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Finaliser votre commande</CardTitle>
                <CardDescription>
                  {selectedPlatform.name} - {selectedService.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleOrderSubmit} className="space-y-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Package sélectionné :</h4>
                    <p className="text-blue-700">{orderForm.package}</p>
                  </div>
                  
                  <div>
                    <Label htmlFor="username">Nom d'utilisateur/Lien du compte</Label>
                    <Input
                      id="username"
                      placeholder="@votre_nom_utilisateur ou lien du profil"
                      value={orderForm.username}
                      onChange={(e) => setOrderForm({...orderForm, username: e.target.value})}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="details">Instructions spéciales (optionnel)</Label>
                    <Textarea
                      id="details"
                      placeholder="Précisez vos besoins spécifiques..."
                      className="min-h-[100px]"
                    />
                  </div>

                  <div className="bg-green-50 border-2 border-green-200 p-6 rounded-lg">
                    <h4 className="font-bold text-green-800 mb-3 flex items-center text-lg">
                      <MessageCircle className="w-6 h-6 mr-2" />
                      ⚠️ ÉTAPE OBLIGATOIRE AVANT PAIEMENT
                    </h4>
                    <div className="space-y-3">
                      <p className="text-green-700 font-medium">
                        Avant d'effectuer votre dépôt, vous DEVEZ contacter notre assistance WhatsApp pour :
                      </p>
                      <ul className="list-disc list-inside text-green-700 space-y-1 ml-4">
                        <li>Confirmer votre commande</li>
                        <li>Recevoir les instructions de paiement</li>
                        <li>Obtenir votre numéro de référence</li>
                      </ul>
                      <div className="bg-white p-4 rounded-lg border-2 border-green-300">
                        <div className="flex items-center justify-center">
                          <MessageCircle className="w-8 h-8 text-green-600 mr-3" />
                          <div className="text-center">
                            <p className="font-bold text-green-800">Assistance WhatsApp</p>
                            <p className="text-2xl font-bold text-green-600"><a href="https://wa.me/237695460340?text=Bonjour%2C%20je%20souhaite%20finaliser%20ma%20commande." target="_blank" rel="noopener noreferrer">695-460-340</a></p>
                            <p className="text-sm text-green-600">Disponible 24h/24 - 7j/7</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border-2 border-yellow-200 p-4 rounded-lg">
                    <h4 className="font-semibold text-yellow-800 mb-2 flex items-center">
                      <CreditCard className="w-5 h-5 mr-2" />
                      Informations de Paiement (Après contact WhatsApp)
                    </h4>
                    <p className="text-yellow-700 text-sm mb-3">
                      Ces numéros seront confirmés par notre assistance WhatsApp :
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">MTN Mobile Money:</span>
                        <span className="text-blue-600 font-mono">679-86-3847</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Orange Money:</span>
                        <span className="text-orange-600 font-mono">695-4603-40</span>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Envoyer la Commande
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Home Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SocialBoost Pro
              </h1>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-5 h-5 text-green-600" />
                <span className="text-green-600 font-semibold"><a href="https://wa.me/237695460340?text=Bonjour%2C%20je%20souhaite%20plus%20d%27informations%20sur%20vos%20services." target="_blank" rel="noopener noreferrer">WhatsApp: 695-460-340</a></span>
              </div>
              <nav className="hidden md:flex space-x-6">
                <a href="#services" className="text-gray-600 hover:text-blue-600 transition-colors">Services</a>
                <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition-colors">Témoignages</a>
                <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-gray-800 mb-6">
            Boostez Vos Réseaux Sociaux
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Monétisez et développez vos comptes Facebook, Instagram, Telegram et TikTok avec nos services professionnels
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Badge variant="secondary" className="text-lg py-2 px-4">
              <Users className="w-5 h-5 mr-2" />
              +15K Clients Satisfaits
            </Badge>
            <Badge variant="secondary" className="text-lg py-2 px-4">
              <Shield className="w-5 h-5 mr-2" />
              100% Sécurisé
            </Badge>
            <Badge variant="secondary" className="text-lg py-2 px-4">
              <TrendingUp className="w-5 h-5 mr-2" />
              Résultats Garantis
            </Badge>
          </div>
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg">
            Commencer Maintenant
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Nos Services par Plateforme
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {platforms.map((platform, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 ${platform.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <img src={platform.logo} alt={platform.name} className="w-10 h-10 object-contain" />
                  </div>
                  <CardTitle className="text-xl">{platform.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {platform.services.map((service, serviceIndex) => (
                      <div 
                        key={serviceIndex} 
                        className="border-l-4 border-blue-500 pl-4 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                        onClick={() => handleServiceClick(platform, service)}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-sm">{service.name}</span>
                          <span className="text-blue-600 font-bold text-sm">À partir de 1000F</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">{service.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Témoignages Clients avec Preuves
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={`Preuve ${testimonial.platform}`}
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                  </div>
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-2 font-semibold">"{testimonial.result}"</p>
                  <p className="text-sm text-gray-500 mb-4">{testimonial.details}</p>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.platform}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold mb-8">Contactez-Nous</h3>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Prêt à booster vos réseaux sociaux ? Contactez notre équipe d'experts dès maintenant !
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <div className="flex items-center">
              <MessageCircle className="w-6 h-6 mr-3 text-green-400" />
              <div>
                <div className="font-semibold">WhatsApp: 695-460-340</div>
                <div className="text-sm text-gray-400">Support 24/7</div>
              </div>
            </div>
            <div className="flex items-center">
              <Phone className="w-6 h-6 mr-3" />
              <div>
                <div className="font-semibold">MTN: 619-8638-47</div>
                <div className="font-semibold">Orange: 695-4603-40</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">SocialBoost Pro</span>
          </div>
          <p className="text-gray-400 mb-4">
            Votre partenaire de confiance pour la croissance sur les réseaux sociaux
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            © 2024 SocialBoost Pro. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

