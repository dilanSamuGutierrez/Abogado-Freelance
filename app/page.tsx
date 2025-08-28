"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, MessageCircle, Star, Users, Menu, X, Scale, Shield, FileText } from "lucide-react"

export default function LawyerLanding() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hola, necesito asesoría legal. ¿Podríamos agendar una consulta?")
    window.open(`https://wa.me/1234567890?text=${message}`, "_blank")
  }

  const inicioRef = useRef<HTMLElement | null>(null);
  const serviciosRef = useRef<HTMLElement | null>(null);
  const contactoRef = useRef<HTMLElement | null>(null);

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Scale className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">Abogado Freelancer</span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection(inicioRef)}
                className="text-foreground hover:text-primary transition-colors"
              >
                Inicio
              </button>

              <button
                onClick={() => scrollToSection(serviciosRef)}
                className="text-foreground hover:text-primary transition-colors"
              >
                Servicios Legales
              </button>

               <button
                onClick={() => scrollToSection(contactoRef)}
                className="text-foreground hover:text-primary transition-colors"
              >
                Consulta
              </button>
              <Button onClick={handleWhatsApp} size="sm" className="bg-primary hover:bg-primary/90">
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <a
                  href="#inicio"
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Inicio
                </a>
                <a
                  href="#servicios"
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Servicios Legales
                </a>
                <a
                  href="#contacto"
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Consulta
                </a>
                <Button onClick={handleWhatsApp} size="sm" className="bg-primary hover:bg-primary/90 w-fit">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Fixed CTA Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={handleWhatsApp}
          className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg rounded-full p-4"
          size="lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      <section
        ref={inicioRef}
        id="inicio"
        className="relative bg-gradient-to-br from-primary/5 to-accent/5 pt-24 pb-20 px-4 overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/modern-office-building-with-professional-business-.png"
            alt="Oficina legal profesional"
            className="w-full h-full object-cover opacity-10"
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              {/* Logo */}
              <div className="mb-8">
                <div className="w-20 h-20 bg-primary rounded-full mx-auto lg:mx-0 flex items-center justify-center mb-4">
                  <Scale className="h-10 w-10 text-primary-foreground" />
                </div>
                <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
                  Abogado Freelancer
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto lg:mx-0">
                  Asesoría legal personalizada y profesional. Defiendo tus derechos con experiencia, dedicación y
                  resultados comprobados.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Button
                  onClick={handleWhatsApp}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
                  size="lg"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Consulta por WhatsApp
                </Button>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg bg-transparent"
                  size="lg"
                  onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Consulta Gratuita
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <img
                src="/professional-team-working-in-modern-office-with-la.png"
                alt="Abogado trabajando en oficina profesional"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-lg shadow-lg border">
                <div className="text-2xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground">Años de experiencia</div>
              </div>
              <div className="absolute -top-6 -right-6 bg-card p-4 rounded-lg shadow-lg border">
                <div className="text-2xl font-bold text-primary">300+</div>
                <div className="text-sm text-muted-foreground">Casos exitosos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={serviciosRef} id="servicios" className="py-20 px-4 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">Servicios Legales</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Especializado en múltiples áreas del derecho para brindarte la mejor asesoría legal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="relative h-48 overflow-hidden rounded-t-lg">
                <img
                  src="/premium-service-with-elegant-professional-setting.png"
                  alt="Derecho Civil"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-accent-foreground" />
                </div>
                <CardTitle className="text-accent">Derecho Civil</CardTitle>
                <CardDescription>
                  Contratos, responsabilidad civil, derecho de familia, sucesiones y disputas patrimoniales.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="relative h-48 overflow-hidden rounded-t-lg">
                <img
                  src="/expert-team-of-professionals-collaborating-in-mode.png"
                  alt="Derecho Laboral"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent-foreground" />
                </div>
                <CardTitle className="text-accent">Derecho Laboral</CardTitle>
                <CardDescription>
                  Despidos injustificados, acoso laboral, reclamaciones salariales y negociación colectiva.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="relative h-48 overflow-hidden rounded-t-lg">
                <img
                  src="/24-7-availability-clock-with-professional-customer.png"
                  alt="Derecho Penal"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-accent-foreground" />
                </div>
                <CardTitle className="text-accent">Derecho Penal</CardTitle>
                <CardDescription>
                  Defensa penal, delitos económicos, violencia de género y representación en juicios.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4 text-balance">
              ¡Primera Consulta Gratuita!
            </h2>
            <p className="text-xl md:text-2xl opacity-90 mb-8 text-pretty">
              Analizo tu caso sin costo. Obtén asesoría legal profesional y conoce tus opciones legales.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 mb-8">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">GRATIS</div>
                <div className="text-sm opacity-80">Primera consulta</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">24h</div>
                <div className="text-sm opacity-80">Respuesta garantizada</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">15+</div>
                <div className="text-sm opacity-80">Años de experiencia</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleWhatsApp}
              className="bg-white text-primary hover:bg-white/90 px-8 py-3 text-lg font-semibold"
              size="lg"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Consulta Gratuita Ahora
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 text-lg bg-transparent"
              size="lg"
              onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
            >
              Más Información
            </Button>
          </div>

          <p className="text-sm opacity-75 mt-4">
            *Consulta gratuita de 30 minutos para evaluar tu caso. Sin compromiso.
          </p>
        </div>
      </section>

      <section ref={contactoRef} id="contacto" className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16"> 
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Solicita tu Consulta Legal
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Cuéntame tu caso y recibe asesoría legal personalizada. Respuesta garantizada en 24 horas.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Formulario de Consulta</CardTitle>
                <CardDescription>
                  Describe tu situación legal y me pondré en contacto contigo para agendar una consulta.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nombre completo</Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Correo electrónico</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Describe tu caso legal</Label>
                    <Textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe brevemente tu situación legal, el tipo de asesoría que necesitas..."
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                    Solicitar Consulta
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Información de Contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-accent" />
                    <span>+1 (234) 567-8900</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-accent" />
                    <span>abogado@consultorialegal.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-accent" />
                    <span>Av. Justicia 123, Centro Legal</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>¿Por qué elegir mis servicios?</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span>15+ años de experiencia legal</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span>300+ casos exitosos</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span>Primera consulta gratuita</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span>Atención personalizada 24/7</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Testimonios de Clientes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              La confianza de mis clientes es el mejor respaldo de mi trabajo legal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "Excelente abogado. Me ayudó a resolver un problema laboral complejo y obtuve una indemnización justa.
                  Muy profesional y dedicado."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground font-semibold">MR</span>
                  </div>
                  <div>
                    <div className="font-semibold">María Rodríguez</div>
                    <div className="text-sm text-muted-foreground">Caso Laboral</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "Me defendió en un caso penal difícil y logró que se retiraran todos los cargos. Su experiencia y
                  dedicación fueron clave."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground font-semibold">CL</span>
                  </div>
                  <div>
                    <div className="font-semibold">Carlos López</div>
                    <div className="text-sm text-muted-foreground">Caso Penal</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "Asesoría legal excepcional en mi divorcio. Protegió mis intereses y los de mis hijos. Lo recomiendo
                  totalmente."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground font-semibold">AS</span>
                  </div>
                  <div>
                    <div className="font-semibold">Ana Silva</div>
                    <div className="text-sm text-muted-foreground">Derecho Familiar</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-8 border">
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-4">
              ¿Necesitas Asesoría Legal Profesional?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Únete a más de 300 clientes que han confiado en mi experiencia legal. Agenda tu consulta gratuita hoy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={handleWhatsApp}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
                size="lg"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Consulta Gratuita
              </Button>
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg bg-transparent"
                size="lg"
                onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
              >
                Ver Más Casos
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-card py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 Abogado Freelancer. Todos los derechos reservados. | Colegiado N° 12345
          </p>
        </div>
      </footer>
    </div>
  )
}
