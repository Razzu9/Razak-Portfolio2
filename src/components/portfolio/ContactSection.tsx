import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Linkedin, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 6281825284',
    href: 'tel:+916281825284'
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'kambalanaga18@gmail.com',
    href: 'mailto:kambalanaga18@gmail.com'
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Jaggayyapet, Andhra Pradesh, India',
    href: null
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: 'https://www.linkedin.com/in/kambala-naga-veerendra-kumar-35921134a'
  }
];

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: ''
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate send

    console.log('Form submitted:', data);

    toast({
      title: 'Message Sent! 🚀',
      description: 'Thank you for reaching out. I will get back to you soon.',
    });

    form.reset();
    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="py-20 xl:py-32 px-4 xl:px-8 relative overflow-hidden"
    >
      {/* Unified Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 bg-[length:400%_400%] animate-gradient-slow"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Consistent Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/30 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-pink-600/20 rounded-full blur-3xl animate-ping delay-300" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl animate-pulse delay-1500" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto relative z-20">
        <div className="max-w-7xl mx-auto space-y-16 xl:space-y-20">

          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6"
          >
            <h2 className="text-5xl xl:text-7xl font-extrabold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-2xl animate-text-gradient">
              Get In Touch
            </h2>
            <div className="w-40 xl:w-52 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mx-auto rounded-full shadow-2xl shadow-purple-500/60 animate-pulse" />
            <p className="text-lg xl:text-xl text-gray-200 max-w-3xl mx-auto font-light">
              Feel free to reach out for collaborations or just a friendly chat
            </p>
          </motion.div>

          {/* Boxless Two-Column Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-20">

            {/* Contact Information - Floating Style */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Soft Glow */}
              <div className="absolute -inset-8 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl opacity-60" />

              <div className="relative space-y-8">
                <h3 className="text-2xl xl:text-3xl font-bold text-white drop-shadow-xl">
                  Contact Information
                </h3>

                <div className="space-y-5">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;

                    const content = (
                      <div className="group flex items-start gap-5 p-5 rounded-2xl transition-all duration-500 hover:bg-white/10 hover:scale-105">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/30 via-purple-500/30 to-pink-500/30 backdrop-blur-md shadow-lg transition-all duration-500 group-hover:scale-110">
                          <Icon className="h-7 w-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-400">{info.label}</p>
                          <p className="text-lg font-semibold text-white break-words">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    );

                    return info.href ? (
                      <a
                        key={index}
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="block"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={index}>{content}</div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Contact Form - Floating Style */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Soft Glow */}
              <div className="absolute -inset-8 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-indigo-500/10 blur-3xl opacity-60" />

              <div className="relative space-y-8">
                <h3 className="text-2xl xl:text-3xl font-bold text-white drop-shadow-xl">
                  Send a Message
                </h3>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                    <FormField
                      control={form.control}
                      name="name"
                      rules={{ required: 'Name is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name"
                              {...field}
                              className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus-visible:ring-4 focus-visible:ring-purple-400/50 transition-all duration-300 backdrop-blur-md"
                            />
                          </FormControl>
                          <FormMessage className="text-pink-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      rules={{
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="your.email@example.com"
                              {...field}
                              className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus-visible:ring-4 focus-visible:ring-indigo-400/50 transition-all duration-300 backdrop-blur-md"
                            />
                          </FormControl>
                          <FormMessage className="text-pink-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="subject"
                      rules={{ required: 'Subject is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">Subject</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="What's this about?"
                              {...field}
                              className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus-visible:ring-4 focus-visible:ring-purple-400/50 transition-all duration-300 backdrop-blur-md"
                            />
                          </FormControl>
                          <FormMessage className="text-pink-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      rules={{ required: 'Message is required' }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-300">Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Your message..."
                              className="min-h-40 resize-none bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus-visible:ring-4 focus-visible:ring-indigo-400/50 transition-all duration-300 backdrop-blur-md"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-pink-400" />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full gap-3 text-lg py-7 font-semibold relative overflow-hidden bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-pink-500 hover:to-indigo-600 shadow-2xl shadow-purple-500/50 transition-all duration-500 hover:scale-105 active:scale-95"
                      disabled={isSubmitting}
                    >
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        <Send className="h-5 w-5" />
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </span>
                      <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
                    </Button>

                  </form>
                </Form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}