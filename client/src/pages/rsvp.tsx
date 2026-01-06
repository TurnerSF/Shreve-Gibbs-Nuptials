import Layout from "@/components/layout";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const formSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email"),
  attending: z.enum(["yes", "no"], {
    required_error: "Please let us know if you can attend",
  }),
  guests: z.string().optional(),
  dietary: z.string().optional(),
});

export default function RSVP() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      guests: "0",
      dietary: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "RSVP Received!",
      description: values.attending === "yes" 
        ? "We can't wait to celebrate with you!" 
        : "We're sorry to miss you, but thank you for letting us know.",
      duration: 5000,
    });
    form.reset();
  }

  return (
    <Layout>
      <div className="min-h-screen py-20 bg-secondary/30 flex items-center justify-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-none shadow-xl bg-card/90 backdrop-blur">
              <CardContent className="p-8 md:p-12">
                <div className="text-center mb-10">
                  <h1 className="font-serif text-5xl text-foreground mb-4">RSVP</h1>
                  <p className="text-muted-foreground">Please respond by September 1st, 2026</p>
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-wide text-xs">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="bg-background border-border/50 focus:border-primary h-12 font-serif text-lg" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-wide text-xs">Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" {...field} className="bg-background border-border/50 focus:border-primary h-12 font-serif text-lg" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="attending"
                      render={({ field }) => (
                        <FormItem className="space-y-4">
                          <FormLabel className="uppercase tracking-wide text-xs">Will you be attending?</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex flex-col space-y-2"
                            >
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="yes" />
                                </FormControl>
                                <FormLabel className="font-normal font-serif text-lg cursor-pointer">Joyfully Accepts</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="no" />
                                </FormControl>
                                <FormLabel className="font-normal font-serif text-lg cursor-pointer">Regretfully Declines</FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="guests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-wide text-xs">Number of Guests (including yourself)</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" max="10" {...field} className="bg-background border-border/50 focus:border-primary h-12 font-serif text-lg" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="dietary"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-wide text-xs">Dietary Restrictions</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Please list any allergies or dietary requirements..." {...field} className="bg-background border-border/50 focus:border-primary min-h-[100px] font-serif text-lg resize-none" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full h-14 text-lg font-serif uppercase tracking-widest bg-primary hover:bg-primary/90 text-primary-foreground shadow-md transition-all">
                      Send RSVP
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
