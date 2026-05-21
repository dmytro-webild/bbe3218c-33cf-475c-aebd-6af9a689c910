"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import FeatureCardSixteen from "@/components/sections/feature/FeatureCardSixteen";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import TeamCardFive from "@/components/sections/team/TeamCardFive";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import { Sparkles, ArrowUpRight, Zap, Bot, Palette, Rocket, Shield, Monitor, Smartphone, MessageCircle } from "lucide-react";

export default function MervantoPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="none"
      cardStyle="glass-elevated"
      primaryButtonStyle="metallic"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
          brandName="Mervanto"
          navItems={[
            { name: "Services", id: "services" },
            { name: "Digital", id: "digital" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Buy Now", href: "https://rgmumhmv.mychariow.shop" }}
        />
        <HeroSplitDoubleCarousel
          title="Mervanto Digital ⚡"
          description="Futuristic digital agency based in Kinshasa. We build modern websites, high-end branding, AI solutions, and digital marketing strategies with a cyberpunk aesthetic."
          tag="Futuristic Digital Agency"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "canvas-reveal" }}
          buttons={[
            { text: "Start Project", href: "#contact" },
            { text: "Shop Digital", href: "https://rgmumhmv.mychariow.shop" },
          ]}
          buttonAnimation="slide-up"
          carouselPosition="right"
          leftCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/vivid-abstract-psychedelic-corridor-pattern-background-with-blue-purple-colors_181624-26263.jpg", imageAlt: "Cyberpunk interface" },
            { imageSrc: "http://img.b2bpic.net/free-photo/view-brain-with-circuit-board_23-2150834081.jpg", imageAlt: "AI development" },
            { imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-red-blue-3d-glasses-reflective-background_23-2148188145.jpg", imageAlt: "Brand identity" },
          ]}
          rightCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/trails-colorful-spots-light_23-2147785862.jpg", imageAlt: "Digital marketing" },
            { imageSrc: "http://img.b2bpic.net/free-photo/cyber-security-expert-working-with-technology-neon-lights_23-2151645673.jpg", imageAlt: "Web development" },
            { imageSrc: "http://img.b2bpic.net/free-photo/blue-beams-spread-like-light-fan-neon-fan_169016-71467.jpg", imageAlt: "Cyberpunk aesthetics" },
          ]}
        />
        <FeatureBento
          title="Nos Services"
          description="Des solutions numériques haute performance pour transformer votre business."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            { title: "Sites Web", description: "Développement moderne et responsive.", bentoComponent: "reveal-icon", icon: Monitor },
            { title: "Branding", description: "Identité visuelle forte et futuriste.", bentoComponent: "reveal-icon", icon: Palette },
            { title: "Automatisation IA", description: "Boostez vos processus avec l'intelligence artificielle.", bentoComponent: "reveal-icon", icon: Bot },
            { title: "Marketing Digital", description: "Stratégies de croissance et visibilité.", bentoComponent: "reveal-icon", icon: Rocket },
            { title: "Digital Products", description: "Ebooks et templates prêts à l'emploi.", bentoComponent: "reveal-icon", icon: Zap },
          ]}
        />
        <FeatureCardTwentySix
          title="Digital Shop"
          description="Accédez à nos outils, templates et ebooks exclusifs sur Chariow."
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Commander maintenant", href: "https://rgmumhmv.mychariow.shop" }]}
          features={[
            { title: "Ebooks", description: "Guides stratégiques", buttonIcon: ArrowUpRight, buttonHref: "https://rgmumhmv.mychariow.shop" },
            { title: "Templates", description: "Design prêt à l'emploi", buttonIcon: ArrowUpRight, buttonHref: "https://rgmumhmv.mychariow.shop" },
            { title: "Packs", description: "Offres groupées", buttonIcon: ArrowUpRight, buttonHref: "https://rgmumhmv.mychariow.shop" },
            { title: "Solutions IA", description: "Automatisation avancée", buttonIcon: ArrowUpRight, buttonHref: "https://rgmumhmv.mychariow.shop" },
          ]}
        />
        <ContactCTA
          tag="Contactez-nous"
          title="Prêt à passer au niveau supérieur ?"
          description="Mervanto Digital à Kinshasa. Contactez-nous par WhatsApp, Email ou réseaux sociaux. Paiements acceptés : Orange Money et Airtel Money."
          background={{ variant: "rotated-rays-animated" }}
          buttons={[
            { text: "WhatsApp", href: "https://wa.me/+243970453156" },
            { text: "Email", href: "mailto:merveilmukoko868@gmail.com" },
          ]}
          useInvertedBackground={true}
        />
        <FooterBase
          logoText="Mervanto"
          copyrightText="© 2025 Mervanto Digital | Kinshasa"
          columns={[
            { title: "Social", items: [{ label: "TikTok", href: "https://tiktok.com/@merveilmukoko782" }, { label: "Instagram", href: "https://www.instagram.com/mervantodigital20" }] },
            { title: "Paiements", items: [{ label: "Orange: +243851626766", href: "#" }, { label: "Airtel: +243970453156", href: "#" }] },
            { title: "Services", items: [{ label: "Web", href: "#" }, { label: "IA", href: "#" }, { label: "Branding", href: "#" }] }
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}