import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { profile } from "@/data/profile";
import henriqueNeon from "@/assets/henrique-neon.jpg";

const contactLinks = [
  {
    label: "E-mail",
    value: profile.email,
    href: profile.emailHref,
    icon: Mail,
    external: false,
  },
  {
    label: "WhatsApp",
    value: profile.phone,
    href: profile.whatsappUrl,
    icon: MessageCircle,
    external: true,
  },
  {
    label: "Instagram",
    value: profile.instagramHandle,
    href: profile.instagramUrl,
    icon: Instagram,
    external: true,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedinUrl,
    icon: Linkedin,
    external: true,
  },
];

const Contact = () => {
  return (
    <Layout showEchelonFooter>
      <section className="container-wide min-h-[calc(100vh-200px)] py-16 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <div className="space-y-12">
            <div>
              <h1 className="animate-fade-in-up text-5xl font-display font-bold tracking-tight md:text-7xl lg:text-8xl">
                Vamos
                <br />
                conversar.
              </h1>
              <p
                className="mt-6 max-w-md text-lg text-muted-foreground animate-fade-in-up md:text-xl"
                style={{ animationDelay: "0.1s" }}
              >
                Palestras, mentorias, projetos e imprensa. Me chama por onde
                for melhor para você.
              </p>
            </div>

            {/* Contact links */}
            <div
              className="border-t border-separator animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 border-b border-separator py-4 transition-colors hover:text-accent"
                  >
                    <Icon
                      size={18}
                      className="shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="mt-1 break-words text-base md:text-lg">
                        {item.value}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                );
              })}
            </div>

            {/* Location + press kit */}
            <div
              className="flex flex-col gap-6 animate-fade-in-up sm:flex-row sm:items-end sm:justify-between"
              style={{ animationDelay: "0.3s" }}
            >
              <div>
                <p className="text-label mb-2">Base</p>
                <p className="text-lg">{profile.location}</p>
              </div>
            </div>
          </div>

          {/* Portrait */}
          <div className="hidden lg:block">
            <div className="aspect-[4/5] overflow-hidden bg-secondary">
              <img
                src={henriqueNeon}
                alt="João Henrique no evento NEON, em Maceió"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
