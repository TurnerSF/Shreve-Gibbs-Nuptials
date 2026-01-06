import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Gift, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Registry() {
  const gifts = [
    { name: "KitchenAid Artisan Stand Mixer", link: "https://www.williams-sonoma.com", price: "$449" },
    { name: "Le Creuset Dutch Oven", link: "https://www.lecreuset.com", price: "$380" },
    { name: "Dyson V15 Detect Vacuum", link: "https://www.dyson.com", price: "$749" },
    { name: "Brooklinen Luxe Core Sheet Set", link: "https://www.brooklinen.com", price: "$189" },
    { name: "Custom Framed Wedding Portrait", link: "https://www.framebridge.com", price: "$150" },
    { name: "Crate & Barrel Aspen Dinnerware", link: "https://www.crateandbarrel.com", price: "$120" },
  ];

  return (
    <Layout>
      <div className="bg-secondary/30 min-h-screen py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">Registry</h1>
            <p className="text-muted-foreground font-light tracking-wide uppercase">Your presence is our greatest gift</p>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto italic">
              Should you wish to honor us with a gift, we have curated a selection of items to help us start our home together.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {gifts.map((gift, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300 bg-card/80 backdrop-blur">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Gift className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg">{gift.name}</h3>
                        <p className="text-sm text-primary/70">{gift.price}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" asChild className="text-muted-foreground hover:text-primary">
                      <a href={gift.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-20 p-12 bg-primary/5 rounded-none border border-primary/20 text-center"
          >
            <Heart className="w-8 h-8 text-primary mx-auto mb-6" />
            <h2 className="font-serif text-3xl mb-4">Honeymoon Fund</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              If you prefer, you can also contribute to our honeymoon fund as we plan our first adventure as a married couple.
            </p>
            <Button className="bg-primary hover:bg-primary/90 rounded-none px-8 font-serif uppercase tracking-widest h-12">
              Contribute to Fund
            </Button>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
