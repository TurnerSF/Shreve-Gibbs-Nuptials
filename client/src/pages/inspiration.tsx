import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { Link } from "wouter";

// Images generated in previous step
import img1 from "@assets/generated_images/elegant_formal_wedding_attire_collage_1.png";
import img2 from "@assets/generated_images/elegant_formal_wedding_attire_collage_2.png";
import img3 from "@assets/generated_images/elegant_formal_wedding_attire_collage_3.png";
import img4 from "@assets/generated_images/elegant_formal_wedding_attire_collage_4.png";
import img5 from "@assets/generated_images/elegant_formal_wedding_attire_collage_5.png";
import img6 from "@assets/generated_images/elegant_formal_wedding_attire_collage_6.png";

export default function InspirationBoard() {
  const images = [
    { src: img1, title: "Champagne Elegance", category: "Gowns" },
    { src: img2, title: "Midnight Tuxedo", category: "Menswear" },
    { src: img3, title: "Sage Sophistication", category: "Cocktail" },
    { src: img4, title: "Charcoal Tailoring", category: "Suits" },
    { src: img5, title: "Emerald Grace", category: "Gowns" },
    { src: img6, title: "The Details", category: "Accessories" },
  ];

  return (
    <Layout>
      <div className="bg-background min-h-screen py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <Link href="/dress-code">
              <a className="flex items-center text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Guide
              </a>
            </Link>
          </div>

          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-4">Inspiration Board</h1>
            <p className="font-script text-3xl text-primary">Curated by Sydney</p>
            <div className="w-24 h-[1px] bg-primary/30 mx-auto mt-8" />
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative group overflow-hidden bg-muted rounded-sm break-inside-avoid shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <img 
                  src={image.src} 
                  alt={image.title}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <p className="text-white/70 text-xs uppercase tracking-[0.2em] mb-1">{image.category}</p>
                  <h3 className="text-white font-serif text-xl">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 text-center max-w-xl mx-auto">
            <p className="text-muted-foreground font-light leading-relaxed italic">
              "We chose this style to create a beautiful, cohesive atmosphere for our memories. We can't wait to see everyone looking their best!"
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
