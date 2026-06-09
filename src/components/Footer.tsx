import React from 'react';
import Logo from "../assets/images/logo.png";

const SOCIAL_LINKS = [
  {
    name: 'Tiktok',
    iconSrc: 'https://cdn.simpleicons.org/tiktok/ffffff',
    href: 'https://www.tiktok.com/@z4qrz',
  },
  {
    name: 'Instagram',
    iconSrc: 'https://cdn.simpleicons.org/instagram/ffffff',
    href: 'https://www.instagram.com/warung_makan_serasa/',
  },
  {
    name: 'WhatsApp',
    iconSrc: 'https://cdn.simpleicons.org/whatsapp/ffffff',
    href: 'https://wa.me/085122627957',
  },
];

const QUICK_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Tentang', href: '#about' },
  { name: 'Menu', href: '/menu' },
  { name: 'Hemat!', href: '#chefs' },
];

const CONTACT_INFO = {
  address: ['Jl. Gatramas Raya No.5, Bojongsari I, Bojongsari', 'Kec. Kembaran, Kabupaten Banyumas, Jawa Tengah 53182'],
  phone: '085122627957',
  email: 'warungserasa@gmail.com',
};

const HOURS = [
  { days: 'Senin', time: '08.00 - 21.00' },
  { days: 'Selasa', time: '08.00 - 21.00' },
  { days: 'Rabu', time: '08.00 - 21.00' },
  { days: 'Kamis', time: '08.00 - 21.00' },
  { days: 'Jumat', time: '08.00 - 21.00' },
  { days: 'Sabtu', time: '08.00 - 21.00' },
  { days: 'Minggu', time: '08.00 - 21.00' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Smooth scrolling for internal anchor links
  const scrollToSection = (href: string) => {
    if (href.startsWith("/")) {
      window.location.href = href;
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-muted/50 border-t mt-12 md:mt-20">
      <div className="container-width py-12" id="contact">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Description */}
          <div className="space-y-4">
          <div className="flex-shrink-0">
            <img src={Logo} width={200} height={200} className="p-2"/>
          </div>
            <p className="text-muted-foreground leading-relaxed">
              Warung Serasa, tempat kuliner UMKM dengan rasa nikmat, harga bersahabat, dan suasana santai yang bikin betah.

            </p>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map(({ name, iconSrc, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                >
                  <img src={iconSrc} alt={`${name} icon`} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map(({ name, href }) => (
                <li key={name}>
                  <button
                    onClick={() => scrollToSection(href)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-left"
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Contact</h4>
            <div className="space-y-2 text-muted-foreground">
              {CONTACT_INFO.address.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
              <p>{CONTACT_INFO.phone}</p>
              <p>{CONTACT_INFO.email}</p>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Hours</h4>
            <div className="space-y-2 text-muted-foreground">
              {HOURS.map(({ days, time }) => (
                <div key={days} className="flex justify-between">
                  <span>{days}:</span>
                  <span>{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            © {currentYear} Warung Serasa. All rights reserved. | Made With Love from Informatic Engineering.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
