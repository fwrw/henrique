import { Link } from "react-router-dom";
import { profile } from "@/data/profile";

interface FooterProps {
  variant?: "default" | "echelon";
}

export function Footer({ variant = "default" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  if (variant === "echelon") {
    return (
      <footer className="mt-auto border-t border-separator">
        {/* Main Footer Content */}
        <div className="container-wide py-12 md:py-16">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
            {/* Location */}
            <div className="space-y-3">
              <p className="text-label">Localização</p>
              <div className="space-y-1 text-sm text-foreground">
                <p>Igarassu, PE</p>
                <p>Brasil</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="space-y-3">
              <p className="text-label">Navegação</p>
              <div className="space-y-1 text-sm">
                <Link
                  to="/agenda"
                  className="block text-foreground transition-colors hover:text-accent"
                >
                  Agenda
                </Link>
                <Link
                  to="/projetos"
                  className="block text-foreground transition-colors hover:text-accent"
                >
                  Projetos
                </Link>
                <Link
                  to="/sobre"
                  className="block text-foreground transition-colors hover:text-accent"
                >
                  Sobre
                </Link>
                <Link
                  to="/contato"
                  className="block text-foreground transition-colors hover:text-accent"
                >
                  Contato
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div className="col-span-2 space-y-3 lg:col-span-1">
              <p className="text-label">Contato</p>
              <div className="space-y-1 text-sm text-foreground">
                <a
                  href={profile.emailHref}
                  className="block break-all transition-colors hover:text-accent"
                >
                  {profile.email}
                </a>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-accent"
                >
                  {profile.phone}
                </a>
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-accent"
                >
                  {profile.instagramHandle}
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-accent"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Legal */}
            <div className="col-span-2 space-y-3 lg:col-span-1">
              <p className="text-label">Legal</p>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>
                  © {currentYear} {profile.name}
                </p>
                <p>Todos os direitos reservados</p>
              </div>
            </div>
          </div>
        </div>

        {/* Large Scrolling Text */}
        <div className="overflow-hidden border-t border-separator py-6 md:py-8">
          <a
            href={profile.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="block"
          >
            <div className="flex animate-marquee whitespace-nowrap">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className="mx-12 font-display text-6xl font-bold text-foreground md:text-8xl lg:text-[10rem]"
                >
                  @HENRIQS.S
                </span>
              ))}
            </div>
          </a>
        </div>
      </footer>
    );
  }

  // Default footer
  return (
    <footer className="border-t border-separator">
      <div className="container-wide py-12 md:py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          {/* Left */}
          <div className="space-y-4">
            <p className="font-display text-xl font-semibold">Henrique</p>
            <p className="text-sm text-muted-foreground">
              Empreendedor · Mentor · Palestrante
            </p>
          </div>

          {/* Center */}
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link to="/agenda" className="hover-highlight">
              Agenda
            </Link>
            <Link to="/projetos" className="hover-highlight">
              Projetos
            </Link>
            <Link to="/sobre" className="hover-highlight">
              Sobre
            </Link>
            <Link to="/contato" className="hover-highlight">
              Contato
            </Link>
          </div>

          {/* Right */}
          <div className="text-sm text-muted-foreground">
            <p>
              © {currentYear} {profile.name}
            </p>
            <p className="mt-1">Igarassu, PE</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
