import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import {
  ArrowRight,
  Palette,
  Code,
  Clapperboard,
  Megaphone,
  Globe,
  Brush,
  Sparkles,
  MapPin,
  Phone,
  Facebook,
  Linkedin,
  Instagram,
  Package,
  Clock,
} from 'lucide-react';

const departments = [
  {
    icon: Megaphone,
    name: 'Brand & Production',
    description:
      'Campaigns, commercials and content that move audiences. Strategy, film production and brand storytelling from first brief to final cut.',
    services: ['Brand Strategy', 'Video Production', 'Photography', 'Campaigns'],
  },
  {
    icon: Palette,
    name: 'Creative & Design',
    description:
      'Visual identities and design systems that make brands unmistakable — logos, motion graphics and creative direction with a signature edge.',
    services: ['Visual Identity', 'Motion Graphics', 'Art Direction', 'UI Design'],
  },
  {
    icon: Code,
    name: 'Web & Tech',
    description:
      'High-performance websites, web apps and digital platforms engineered for speed, scale and conversion.',
    services: ['Web Development', 'Web Apps', 'E-commerce', 'APIs & Integrations'],
  },
];

const highlights = [
  { icon: Clapperboard, label: 'Film & Photo Production' },
  { icon: Brush, label: 'Brand Identity Design' },
  { icon: Globe, label: 'Websites & Platforms' },
  { icon: Sparkles, label: 'Cinematic Storytelling' },
];

const founders = [
  {
    name: 'Saimun Muntasir Shejan',
    title: 'Founder',
    photo: '/Shejan.png',
  },
  {
    name: 'Co-Founder',
    title: 'Co-Founder, OLAYO',
    photo: '/image.png',
  },
];

const socials = [
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/WeAreOlayo' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/olayodotco/' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/olayo.co' },
];

export function LandingPage() {
  const { session, profile } = useAuth();

  const dashboardHref = session
    ? profile?.role === 'admin'
      ? '/admin'
      : profile?.role === 'employee'
        ? '/workspace'
        : '/dashboard'
    : '/login';

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src="/png_3.png" alt="OLAYO" className="h-8 w-auto object-contain" />
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#departments" className="hover:text-foreground transition-colors">
              Departments
            </a>
            <a href="#about" className="hover:text-foreground transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            {session ? (
              <Button asChild size="sm">
                <Link to={dashboardHref}>
                  Dashboard
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/login">Login</Link>
                </Button>
                <Button asChild size="sm">
                  <Link to="/register">Register</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-yellow-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 top-20 h-[24rem] w-[24rem] rounded-full bg-orange-200/50 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-amber-500" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-3xl animate-fade-in">
            <Badge variant="outline" className="mb-6 border-orange-300 text-orange-700 bg-orange-50">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              Creative agency & production house — Dhaka, Bangladesh
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
              Where bold ideas become
              <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-amber-600 bg-clip-text text-transparent">
                {' '}finished work
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              A collective of devs, creators, and designers obsessed with refining the
              internet's aesthetic. At Olayo, we build, film, and design with purpose.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="h-12 px-8">
                <a href="#contact">
                  Book Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-8">
                <a href="#departments">Explore Departments</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="border-y border-border/60 bg-card/60">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {highlights.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <item.icon className="h-4 w-4 text-primary" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Three departments. One studio.</h2>
          <p className="mt-3 text-muted-foreground">
            Every engagement draws on the right mix of disciplines, so projects move
            faster and nothing gets lost between teams.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {departments.map((dept) => (
            <Card
              key={dept.name}
              className="group bg-card border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <dept.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{dept.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {dept.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {dept.services.map((service) => (
                    <Badge key={service} variant="secondary" className="text-xs font-normal">
                      {service}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About / co-founders */}
      <section id="about" className="border-y border-border/60 bg-card/60">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">About OLAYO</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              At OLAYO, we believe every brand deserves a powerful digital presence.
              From cinematic visuals to modern digital storytelling, we work closely
              with our clients to transform ideas into impactful experiences.
              Your vision drives our creativity.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
            {founders.map((founder) => (
              <Card key={founder.name} className="bg-card border-border">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-primary/30 bg-muted flex items-center justify-center shrink-0">
                    <img
                      src={founder.photo}
                      alt={founder.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">{founder.name}</p>
                    <p className="text-sm text-muted-foreground">{founder.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Package Builder — coming soon */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <Card className="border-dashed border-2 border-orange-300 bg-orange-50/50">
          <CardContent className="p-10 flex flex-col md:flex-row items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <Package className="h-7 w-7 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <h3 className="text-xl font-semibold">Package Builder</h3>
                <Badge variant="secondary" className="gap-1">
                  <Clock className="h-3 w-3" />
                  Coming soon
                </Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Soon you'll be able to build your own service package — pick design,
                video and web services, see the estimated cost in Taka instantly, and
                send it to us as a project request.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-border/60 bg-card/60">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Book Us / Contact Us</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                DM us to discuss your next project. Tell us what you're building and
                we'll take it from brief to delivery.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-sm">Uttara Sector 10, Road 10/A, Dhaka 1230</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-0.5" />
                  <a href="tel:+8801707893500" className="text-sm hover:text-primary transition-colors">
                    +880 1707 893500
                  </a>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="p-2.5 rounded-lg border border-border bg-background hover:border-primary/50 hover:bg-primary/5 transition-colors"
                  >
                    <social.icon className="h-4 w-4 text-foreground" />
                  </a>
                ))}
                <span className="text-sm text-muted-foreground ml-1">Our socials</span>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-background p-8">
              <p className="text-sm text-muted-foreground leading-relaxed">
                "A collective of devs, creators, and designers obsessed with refining
                the internet's aesthetic. At Olayo, we build, film, and design with purpose."
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Button asChild size="lg">
                  <a href="https://www.facebook.com/WeAreOlayo" target="_blank" rel="noreferrer">
                    Message us on Facebook
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="tel:+8801707893500">Call +880 1707 893500</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <img src="/png_3.png" alt="OLAYO" className="h-7 w-auto object-contain" />
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} OLAYO. Creative production, managed end to end.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#departments" className="hover:text-foreground transition-colors">Departments</a>
            <Link to="/login" className="hover:text-foreground transition-colors">Login</Link>
            <Link to="/register" className="hover:text-foreground transition-colors">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
