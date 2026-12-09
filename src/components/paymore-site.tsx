import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Instagram, Mail, MapPin, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildWhatsAppMessage, buildWhatsAppUrl, hasSelectedServices } from "@/lib/booking";
import {
  businessDetails,
  featuredProjects,
  projectImages,
  serviceOptions,
  SITE_MEDIA,
  type ProjectImage,
} from "@/lib/site-content";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

type SiteLayoutProps = { children: ReactNode };

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="site-frame">
      <SiteHeader />
      <main className="site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="site-topline">
        <div className="site-container flex min-h-9 items-center justify-between gap-3 text-xs">
          <span>Johannesburg, South Africa</span>
          <span>Decks · Pergolas · Home finishes</span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container flex min-h-[4.75rem] items-center justify-between gap-5">
          <Link to="/" aria-label="Paymore Projects home" className="site-logo">
            <img src={SITE_MEDIA.logo} alt="Paymore Projects" width="256" height="96" />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} className="site-nav-link text-sm">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden md:block">
            <Button asChild size="sm" variant="accent">
              <Link to="/contact">
                Start a project <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        <nav
          id="mobile-site-navigation"
          aria-label="Mobile navigation"
          className={`mobile-nav-panel${menuOpen ? " mobile-nav-panel-open" : ""}`}
        >
          <div className="site-container flex flex-col gap-1 pb-5">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="site-nav-link border-b border-border py-3 text-base"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild variant="accent" className="mt-4 self-start">
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                Start a project <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </nav>
      </header>
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="site-container grid gap-8 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:items-end md:py-16">
        <div>
          <Link to="/" aria-label="Paymore Projects home" className="site-logo">
            <img src={SITE_MEDIA.logo} alt="Paymore Projects" width="256" height="96" />
          </Link>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Thoughtful spaces, made for the way you live.
          </p>
        </div>
        <div className="grid gap-2 text-sm">
          <span className="text-muted-foreground">Visit</span>
          <a
            className="site-nav-link max-w-xs"
            href="https://maps.google.com/?q=36+Joel+Road%2C+Johannesburg%2C+Gauteng+2198%2C+South+Africa"
            target="_blank"
            rel="noreferrer"
          >
            {businessDetails.address}
          </a>
        </div>
        <div className="flex flex-col gap-3 text-sm md:items-end">
          <a className="site-nav-link inline-flex items-center gap-2" href={`mailto:${businessDetails.email}`}>
            <Mail aria-hidden="true" className="h-4 w-4" /> {businessDetails.email}
          </a>
          <a
            className="site-nav-link inline-flex items-center gap-2"
            href={businessDetails.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram aria-hidden="true" className="h-4 w-4" /> {businessDetails.instagramLabel}
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="site-container flex flex-col gap-2 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Paymore Projects</span>
          <span>Johannesburg, Gauteng</span>
        </div>
      </div>
    </footer>
  );
}

type VideoFeatureProps = {
  src: string;
  poster: string;
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
  to: "/contact" | "/projects" | "/services";
  size?: "hero" | "story";
  heading?: "h1" | "h2";
};

export function VideoFeature({
  src,
  poster,
  eyebrow,
  title,
  description,
  actionLabel,
  to,
  size = "hero",
  heading = "h1",
}: VideoFeatureProps) {
  return (
    <section className={`video-cover${size === "story" ? " video-cover--story" : ""}`}>
      <video src={src} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
      <div className="video-cover-content">
        <p className="mb-4 text-sm text-primary-foreground">{eyebrow}</p>
        {heading === "h1" ? (
          <h1 className="video-cover-title">{title}</h1>
        ) : (
          <h2 className="video-cover-title">{title}</h2>
        )}
        <p className="video-cover-copy mt-5 text-base leading-7 md:text-lg">{description}</p>
        <Button asChild variant="accent" size="lg" className="mt-7">
          <Link to={to}>
            {actionLabel} <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="page-intro site-container">
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h1 className="page-title mt-4 max-w-4xl text-5xl md:text-7xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">{description}</p>
    </header>
  );
}

type ProjectGalleryProps = {
  items?: ProjectImage[];
  limit?: number;
  showAllLink?: boolean;
};

export function ProjectGallery({
  items = projectImages,
  limit,
  showAllLink = false,
}: ProjectGalleryProps) {
  const visibleItems = limit === undefined ? items : items.slice(0, limit);

  return (
    <div>
      <div className="project-grid">
        {visibleItems.map((project, index) => (
          <figure
            key={`${project.title}-${index}`}
            className={`project-card${project.featured ? " project-card-featured" : ""}${project.orientation === "portrait" ? " project-card-portrait" : ""}`}
          >
            <div className="project-image-wrap">
              <img className="project-image" src={project.image} alt={project.alt} loading="lazy" />
            </div>
            <figcaption className="flex items-start justify-between gap-3 py-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground md:text-base">{project.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{project.service}</p>
              </div>
              <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" />
            </figcaption>
          </figure>
        ))}
      </div>
      {showAllLink ? (
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link to="/projects">
              Explore all projects <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export function ServiceList({ compact = false }: { compact?: boolean }) {
  const services = compact ? serviceOptions.slice(0, 4) : serviceOptions;

  return (
    <ol className="divide-y divide-border border-y border-border">
      {services.map((service, index) => (
        <li key={service.id} className="grid gap-2 py-5 sm:grid-cols-[3.5rem_1fr_1.2fr_auto] sm:items-center sm:gap-5">
          <span className="text-sm text-primary">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="font-display text-2xl leading-tight text-foreground">{service.label}</h3>
          <p className="max-w-lg text-sm leading-6 text-muted-foreground">{service.description}</p>
          <ArrowUpRight aria-hidden="true" className="hidden h-5 w-5 text-accent sm:block" />
        </li>
      ))}
    </ol>
  );
}

export function QuoteRequestForm() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [serviceError, setServiceError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasSelectedServices(selectedServices)) {
      setServiceError(true);
      return;
    }

    const formData = new FormData(event.currentTarget);
    const message = buildWhatsAppMessage({
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      area: String(formData.get("area") ?? ""),
      services: selectedServices,
      details: String(formData.get("details") ?? ""),
    });

    window.location.assign(buildWhatsAppUrl(businessDetails.whatsappNumber, message));
  }

  function toggleService(label: string, checked: boolean) {
    setSelectedServices((current) => {
      const next = checked ? [...current, label] : current.filter((service) => service !== label);
      return [...new Set(next)];
    });
    setServiceError(false);
  }

  return (
    <form className="grid gap-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="quote-name">Your name</Label>
          <Input id="quote-name" name="name" autoComplete="name" placeholder="Name" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="quote-phone">Phone number</Label>
          <Input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your number"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="quote-email">Email address</Label>
          <Input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="quote-area">Project area</Label>
          <Input id="quote-area" name="area" autoComplete="address-level2" placeholder="Suburb or town" required />
        </div>
      </div>

      <fieldset className="grid gap-3">
        <legend className="text-sm font-medium text-foreground">Which services are you interested in?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {serviceOptions.map((service) => (
            <label
              key={service.id}
              htmlFor={`quote-service-${service.id}`}
              className="service-option-card flex min-h-12 cursor-pointer items-center gap-3 rounded-sm px-3 py-2"
            >
              <Checkbox
                id={`quote-service-${service.id}`}
                checked={selectedServices.includes(service.label)}
                onCheckedChange={(checked) => toggleService(service.label, checked === true)}
              />
              <span className="text-sm text-foreground">{service.label}</span>
            </label>
          ))}
        </div>
        {serviceError ? (
          <p role="alert" className="text-sm text-destructive">
            Choose at least one service to continue.
          </p>
        ) : null}
      </fieldset>

      <div className="grid gap-2">
        <Label htmlFor="quote-details">Tell us a little about the project</Label>
        <Textarea
          id="quote-details"
          name="details"
          className="min-h-32"
          placeholder="What would you like to change or build?"
          required
        />
      </div>

      <div className="flex flex-col items-start gap-3">
        <Button type="submit" size="lg" variant="accent">
          Continue to WhatsApp <ArrowUpRight aria-hidden="true" />
        </Button>
        <p className="max-w-lg text-xs leading-5 text-muted-foreground">
          Your selected services and project details will be added to a WhatsApp message for you to review and send.
        </p>
      </div>
    </form>
  );
}

export function HomePage() {
  return (
    <SiteLayout>
      <VideoFeature
        src={SITE_MEDIA.heroVideo.src}
        poster={SITE_MEDIA.heroVideo.poster}
        eyebrow="PAYMORE PROJECTS · JOHANNESBURG"
        title="Make room for the life you love."
        description="Thoughtful decks, pergolas and finishing touches for spaces that feel like home."
        actionLabel="Plan a project"
        to="/contact"
      />

      <section className="site-container grid gap-8 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-end md:py-24">
        <div>
          <p className="text-sm font-semibold text-primary">A better fit for your home</p>
          <h2 className="section-title mt-4 max-w-3xl text-4xl md:text-6xl">
            Good spaces make everyday moments better.
          </h2>
        </div>
        <div>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">
            From composite decking and pergolas to panelling, cupboards and floors, Paymore Projects helps bring
            new life to the spaces around your home.
          </p>
          <Button asChild variant="link" className="mt-4 h-auto px-0 py-2">
            <Link to="/services">
              See all services <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="bg-surface-soft py-16 md:py-24">
        <div className="site-container">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-primary">Selected work</p>
              <h2 className="section-title mt-3 text-4xl md:text-6xl">Outside, reimagined.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Decks, pergolas and details made to bring more possibility to home.
            </p>
          </div>
          <ProjectGallery items={featuredProjects} showAllLink />
        </div>
      </section>

      <VideoFeature
        src={SITE_MEDIA.interiorVideo.src}
        poster={SITE_MEDIA.interiorVideo.poster}
        eyebrow="THOUGHTFUL DETAILS, INSIDE"
        title="Make every room feel considered."
        description="From fluted panelling to kitchen cupboards and laminate floors, the right finish gives a room its own character."
        actionLabel="Explore services"
        to="/services"
        size="story"
        heading="h2"
      />

      <section className="site-container py-16 md:py-24">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <p className="text-sm font-semibold text-primary">What we do</p>
            <h2 className="section-title mt-3 text-4xl md:text-6xl">Made for the way you live.</h2>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            Practical work, considered finishes and clear choices for your next home project.
          </p>
        </div>
        <ServiceList compact />
        <Button asChild variant="outline" className="mt-7">
          <Link to="/services">
            View every service <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </section>

      <section className="bg-primary py-14 text-primary-foreground md:py-20">
        <div className="site-container flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm">Your next idea starts here</p>
            <h2 className="section-title mt-3 max-w-3xl text-4xl md:text-6xl">
              Let’s make your space work better.
            </h2>
          </div>
          <Button asChild variant="accent" size="lg">
            <Link to="/contact">
              Request a quote <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}

export function ProjectsPage() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="Selected work"
        title={<>Spaces that make more of home.</>}
        description="A look at decking, pergolas and outdoor finishes from Paymore Projects."
      />
      <section className="site-container pb-20 md:pb-28">
        <ProjectGallery />
      </section>
      <section className="bg-surface-soft py-14 md:py-20">
        <div className="site-container flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-primary">Have something in mind?</p>
            <h2 className="section-title mt-3 max-w-3xl text-4xl md:text-6xl">Let’s plan your space.</h2>
          </div>
          <Button asChild variant="accent" size="lg">
            <Link to="/contact">
              Start a project <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}

export function ServicesPage() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="Our services"
        title={<>Your home, inside and out.</>}
        description="Outdoor spaces, interior details and useful finishes—chosen around the home you have and the way you live."
      />
      <section className="site-container pb-16 md:pb-24">
        <ServiceList />
      </section>
      <section className="site-container grid gap-8 border-t border-border py-16 md:grid-cols-[0.85fr_1.15fr] md:items-center md:py-24">
        <div>
          <p className="text-sm font-semibold text-primary">A good place to begin</p>
          <h2 className="section-title mt-3 text-4xl md:text-6xl">Tell us what you’re planning.</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
            Choose the services you need and share a few details. We’ll have your request ready to send on WhatsApp.
          </p>
          <Button asChild variant="accent" className="mt-6">
            <Link to="/contact">
              Request a quote <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <figure className="project-image-wrap">
          <img
            className="project-image"
            src={SITE_MEDIA.projects.modernTerrace}
            alt="Contemporary terrace finished with light composite decking and glass."
            loading="lazy"
          />
        </figure>
      </section>
    </SiteLayout>
  );
}

export function AboutPage() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="About Paymore Projects"
        title={<>A more considered way to shape home.</>}
        description="Paymore Projects works across outdoor living and interior finishes, helping Johannesburg homes feel more useful, welcoming and complete."
      />
      <section className="site-container grid gap-8 pb-16 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-14 md:pb-24">
        <div>
          <p className="text-sm font-semibold text-primary">Built around your plans</p>
          <h2 className="section-title mt-3 text-4xl md:text-5xl">Start with the space you want to improve.</h2>
          <div className="mt-5 grid gap-4 text-sm leading-6 text-muted-foreground">
            <p>
              A deck can extend time outside. A pergola can give a patio a stronger sense of place. New panelling,
              cupboards or floors can bring an interior together.
            </p>
            <p>
              Paymore Projects brings these ideas together through decking, pergolas, cladding, panelling, ceilings,
              kitchen cupboards and laminate flooring.
            </p>
          </div>
          <Button asChild variant="outline" className="mt-6">
            <Link to="/services">
              Explore services <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <figure className="project-image-wrap project-card-portrait">
          <img
            className="project-image"
            src={SITE_MEDIA.projects.gardenLounge}
            alt="A finished garden deck with outdoor seating and surrounding trees."
            loading="lazy"
          />
        </figure>
      </section>
      <section className="bg-surface-soft py-14 md:py-20">
        <div className="site-container grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="text-sm font-semibold text-primary">Based in Johannesburg</p>
            <h2 className="section-title mt-3 text-4xl md:text-6xl">Local, and ready to plan.</h2>
          </div>
          <div className="grid gap-3 text-sm leading-6 text-muted-foreground">
            <p>{businessDetails.address}</p>
            <a className="site-nav-link font-semibold" href={`mailto:${businessDetails.email}`}>
              {businessDetails.email}
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export function ContactPage() {
  return (
    <SiteLayout>
      <PageIntro
        eyebrow="Let’s talk about your project"
        title={<>Tell us what you have in mind.</>}
        description="Choose the services you’re interested in and share a few details. Your request will open as a ready-to-send WhatsApp message."
      />
      <section className="site-container contact-grid pb-20 md:pb-28">
        <QuoteRequestForm />
        <aside className="grid content-start gap-8 border-t border-border pt-7 md:border-t-0 md:border-l md:pl-8 md:pt-0">
          <div className="grid gap-3">
            <h2 className="font-display text-3xl text-foreground">Paymore Projects</h2>
            <p className="text-sm leading-6 text-muted-foreground">
              Share your plans with us. We’ll be in touch to discuss the next steps.
            </p>
          </div>
          <div className="grid gap-4 text-sm">
            <a className="site-nav-link flex items-start gap-3" href={`mailto:${businessDetails.email}`}>
              <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="break-all">{businessDetails.email}</span>
            </a>
            <a
              className="site-nav-link flex items-start gap-3"
              href="https://maps.google.com/?q=36+Joel+Road%2C+Johannesburg%2C+Gauteng+2198%2C+South+Africa"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{businessDetails.address}</span>
            </a>
            <a
              className="site-nav-link flex items-center gap-3"
              href={buildWhatsAppUrl(businessDetails.whatsappNumber, "Hello Paymore Projects, I would like to enquire.")}
              target="_blank"
              rel="noreferrer"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-accent-foreground">
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </span>
              <span>WhatsApp {businessDetails.phone}</span>
            </a>
            <a
              className="site-nav-link flex items-center gap-3"
              href={businessDetails.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram aria-hidden="true" className="h-4 w-4 text-primary" />
              {businessDetails.instagramLabel}
            </a>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}