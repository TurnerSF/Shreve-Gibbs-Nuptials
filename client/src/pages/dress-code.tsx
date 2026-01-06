import Layout from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Shirt, Sparkles, Footprints, Image as ImageIcon } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function DressCode() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <Layout>
      <div className="bg-secondary/30 min-h-screen py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">Dress Code</h1>
            <p className="text-muted-foreground font-light tracking-wide uppercase">Black Tie Optional</p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid gap-8 md:grid-cols-3 mb-12"
          >
            <motion.div variants={item}>
              <Card className="h-full border-none shadow-md bg-card/80 backdrop-blur">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">The Vibe</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We're going for a timeless, elegant atmosphere. Think sophisticated silhouettes and refined details.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card className="h-full border-none shadow-md bg-card/80 backdrop-blur">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <Shirt className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">Attire</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Men are encouraged to wear tuxedos or dark formal suits. Women are invited to wear floor-length gowns or elegant cocktail dresses.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card className="h-full border-none shadow-md bg-card/80 backdrop-blur">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <Footprints className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">Footwear</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    The ceremony will be held in a garden with grass. Please choose your footwear accordingly (block heels or wedges recommended).
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <Link href="/inspiration">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 rounded-none font-serif text-lg gap-2 group transition-all duration-300">
                <ImageIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                View Inspiration Board
              </Button>
            </Link>
          </motion.div>

          <div className="mt-20 text-center">
            <p className="font-serif italic text-muted-foreground text-lg">
              "Dress like you're going to meet your worst enemy." — Coco Chanel
            </p>
            <p className="mt-4 text-sm text-primary uppercase tracking-widest font-sans">
              (But we promise we're your best friends!)
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
