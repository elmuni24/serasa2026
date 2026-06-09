import React from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import chef1 from "@/assets/images/chef-1.webp";
import chef2 from "@/assets/images/chef-2.webp";
import chef3 from "@/assets/images/chef-3.webp";
import nasi from "@/assets/images/nasiputih.png";
import goreng from "@/assets/images/gorengori.png";
import geprek from "@/assets/images/geprekori.png";
import lele from "@/assets/images/leleori.png";
import sayur from "@/assets/images/sayurprasmanan.png";
import gorengan from "@/assets/images/gorengan.png";
import teh from "@/assets/images/estehanget.png";
import kopi from "@/assets/images/kopihitam.png";
import milo from "@/assets/images/milo.png";

const ImageWithSkeleton: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [loaded, setLoaded] = React.useState(false);
  return (
    <div className="relative h-44 overflow-hidden bg-slate-900">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700">
          <div className="loader"></div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition duration-500 ease-out ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
};

const MENU_ITEMS = [
  {
    name: "Paket Hemat Lele Goreng",
    category: "Hemat",
    price: "Rp 12.000",
    description: "Paket hemat nasi dan lele goreng kriuk, lengkap dengan sambal uleg pedas.",
    image: chef3,
  },
  {
    name: "Paket Hemat Ayam Geprek",
    category: "Hemat",
    price: "Rp 12.000",
    description: "Paket ayam geprek pedas dengan nasi hangat dan lalapan segar.",
    image: chef2,
  },
  {
    name: "Paket Hemat Ayam Goreng",
    category: "Hemat",
    price: "Rp 12.000",
    description: "Paket ayam goreng garing, nasi putih, dan sambal khas warung.",
    image: chef1,
  },
  {
    name: "Nasi Putih",
    category: "Makanan",
    price: "Rp 2.000",
    description: "Nasi putih pulen yang pas untuk semua lauk warung.",
    image: nasi,
  },
  {
    name: "Ayam Goreng Original",
    category: "Lauk",
    price: "Rp 8.000",
    description: "Ayam goreng original garing dengan bumbu sederhana ala warung.",
    image: goreng,
  },
  {
    name: "Ayam Geprek Original",
    category: "Lauk",
    price: "Rp 8.000",
    description: "Ayam goreng geprek dengan sambal bawang pedas, pas dinikmati hangat.",
    image: geprek,
  },
  {
    name: "Lele Goreng Original",
    category: "Lauk",
    price: "Rp 8.000",
    description: "Lele goreng kriuk dengan sambal kecap dan jeruk nipis.",
    image: lele,
  },
  {
    name: "Sayur Prasmanan",
    category: "Lauk",
    price: "Rp 3.000",
    description: "Sayur prasmanan segar untuk pelengkap lauk harian.",
    image: sayur,
  },
  {
    name: "Gorengan",
    category: "Lauk",
    price: "Rp 1.000",
    description: "Campuran gorengan panas: pisang, tahu, dan tempe renyah.",
    image: gorengan,
  },
  {
    name: "Kopi Hitam",
    category: "Minuman",
    price: "Rp 5.000",
    description: "Kopi hitam pekat dan hangat, cocok untuk teman makan atau ngopi sore.",
    image: kopi,
  },
  {
    name: "Es Teh Manis dan Teh Hangat",
    category: "Minuman",
    price: "Rp 5.000",
    description: "Pilihan teh teh hangat atau es teh manis segar untuk semua selera.",
    image: teh,
  },
  {
    name: "Es Milo",
    category: "Minuman",
    price: "Rp 5.000",
    description: "Es Milo manis dan creamy, favorit buat yang suka minuman cokelat.",
    image: milo,
  },
];

const MenuItems = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {MENU_ITEMS.map((item) => (
        <Card
          key={item.name}
          className="overflow-hidden border border-border bg-muted/70 text-foreground shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-background/80"
          data-aos="fade-up"
        >
          <ImageWithSkeleton src={item.image} alt={item.name} />
          <CardHeader className="space-y-3 border-b border-border pb-4">
            <CardTitle className="text-xl text-white">{item.name}</CardTitle>
            <div className="flex flex-wrap gap-2 text-sm text-slate-300">
              <span>{item.category}</span>
              <span className="rounded-full border border-primary/30 px-2 py-1 text-slate-200">{item.price}</span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 text-slate-200">
            <CardDescription>{item.description}</CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default MenuItems;
