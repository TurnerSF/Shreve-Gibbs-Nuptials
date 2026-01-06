import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/elegant_wedding_floral_background.png";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-background/40 z-10" />

        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.3em] text-sm md:text-base text-foreground/80 mb-6 font-sans">
              We Are Getting Married
            </p>
            <h1 className="font-script text-7xl md:text-9xl text-foreground mb-6 drop-shadow-sm leading-tight">
              Guy & Sydney
            </h1>
            <div className="w-24 h-[1px] bg-primary mx-auto my-8" />
            <p className="font-serif text-2xl md:text-3xl italic text-foreground/90 mb-8">
              October 24th, 2026
            </p>
            <p className="uppercase tracking-widest text-sm text-foreground/70 mb-10">
              Charleston, South Carolina
            </p>
            
            <Link href="/rsvp">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-serif text-lg px-8 py-6 rounded-none shadow-lg hover:shadow-xl transition-all"
              >
                RSVP Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Quote/Intro Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="font-serif text-4xl mb-8 text-primary">Our Story</h2>
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              "Love is composed of a single soul inhabiting two bodies."
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              We are so excited to start this next chapter of our lives together and can't wait to celebrate with all of our favorite people.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
