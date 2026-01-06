import Layout from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, Clock, Info as InfoIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function Info() {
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
            <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">The Details</h1>
            <p className="text-muted-foreground font-light tracking-wide uppercase">Everything you need to know</p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid gap-8 md:grid-cols-2"
          >
            {/* Ceremony */}
            <motion.div variants={item}>
              <Card className="h-full border-none shadow-md bg-card/80 backdrop-blur hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8 text-center flex flex-col items-center h-full">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl mb-2">The Ceremony</h3>
                  <p className="text-primary font-medium mb-4">4:00 PM</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Join us as we exchange vows in the garden.
                    <br />
                    Please arrive by 3:30 PM.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Reception */}
            <motion.div variants={item}>
              <Card className="h-full border-none shadow-md bg-card/80 backdrop-blur hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8 text-center flex flex-col items-center h-full">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl mb-2">The Reception</h3>
                  <p className="text-primary font-medium mb-4">5:30 PM - 11:00 PM</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Cocktails, dinner, and dancing to follow immediately after the ceremony.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Location */}
            <motion.div variants={item} className="md:col-span-2">
              <Card className="border-none shadow-md bg-card/80 backdrop-blur hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl mb-2">The Venue</h3>
                  <p className="text-xl font-serif text-foreground/80 mb-2">The Historic Rice Mill</p>
                  <p className="text-muted-foreground">
                    17 Lockwood Dr, Charleston, SC 29401
                  </p>
                  <div className="mt-6 w-full h-64 bg-muted rounded-md overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-secondary/50">
                       {/* Placeholder for Map - In a real app, embed Google Maps here */}
                       <span className="font-serif italic">Map View Placeholder</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Additional Info */}
            <motion.div variants={item} className="md:col-span-2">
              <Card className="border-none shadow-md bg-card/80 backdrop-blur hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary mx-auto md:mx-0">
                    <InfoIcon className="w-6 h-6" />
                  </div>
                  <div className="text-center md:text-left flex-1">
                    <h3 className="font-serif text-2xl mb-4">Accommodations & Travel</h3>
                    <p className="text-muted-foreground mb-4">
                      We have reserved a block of rooms at The Charleston Place. Please mention the Gibbs/Shreve wedding when booking for a special rate.
                    </p>
                    <p className="text-muted-foreground">
                      <strong>Dress Code:</strong> Black Tie Optional. We ask that men wear tuxedos or dark suits and women wear evening gowns or cocktail dresses.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
