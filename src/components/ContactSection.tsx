import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
    Mail,
    MapPin,
    Phone,
    Send,
    Github,
    Linkedin,
    Twitter,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "mdmohon6145gmail.com",
        href: "mailto:mdmohon6145gmail.com",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+880 1782638193",
        href: "tel:+8801782638193",
    },
    {
        icon: MapPin,
        label: "Location",
        value: "Rajshahi, Bangladesh",
        href: "#",
    },
];

const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/Mohon45" },
    {
        icon: Linkedin,
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/md-mohon-145a87216/?locale=en_US",
    },
    { icon: Twitter, label: "Twitter", href: "#" },
];

const ContactSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Message sent successfully! I'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact" className="section-padding relative">
            <div className="container mx-auto px-4">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="max-w-6xl mx-auto"
                >
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.2 }}
                            className="font-mono text-primary text-sm"
                        >
                            &lt;Contact /&gt;
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 }}
                            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4"
                        >
                            Let's Work Together
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.4 }}
                            className="text-muted-foreground mt-4 max-w-2xl mx-auto"
                        >
                            Have a project in mind? Let's discuss how I can help
                            bring your ideas to life.
                        </motion.p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.5 }}
                            className="glass-card rounded-2xl p-8"
                        >
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Your Name
                                    </label>
                                    <Input
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                name: e.target.value,
                                            })
                                        }
                                        placeholder="mr. x"
                                        required
                                        className="bg-background/50 border-border/50 focus:border-primary"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Your Email
                                    </label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                email: e.target.value,
                                            })
                                        }
                                        placeholder="info@example.com"
                                        required
                                        className="bg-background/50 border-border/50 focus:border-primary"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Your Message
                                    </label>
                                    <Textarea
                                        id="message"
                                        value={formData.message}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                message: e.target.value,
                                            })
                                        }
                                        placeholder="Tell me about your project..."
                                        rows={5}
                                        required
                                        className="bg-background/50 border-border/50 focus:border-primary resize-none"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    variant="hero"
                                    className="w-full gap-2"
                                >
                                    <Send className="w-4 h-4" />
                                    Send Message
                                </Button>
                            </form>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.6 }}
                            className="space-y-8"
                        >
                            {/* Info Cards */}
                            <div className="space-y-4">
                                {contactInfo.map((info, index) => (
                                    <motion.a
                                        key={info.label}
                                        href={info.href}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={
                                            isInView ? { opacity: 1, y: 0 } : {}
                                        }
                                        transition={{
                                            delay: 0.7 + index * 0.1,
                                        }}
                                        whileHover={{ x: 10 }}
                                        className="glass-card rounded-xl p-4 flex items-center gap-4 hover-glow block"
                                    >
                                        <div className="p-3 rounded-lg bg-primary/10">
                                            <info.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                {info.label}
                                            </p>
                                            <p className="font-medium">
                                                {info.value}
                                            </p>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>

                            {/* Social Links */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: 1 }}
                            >
                                <h3 className="text-lg font-semibold mb-4">
                                    Follow Me
                                </h3>
                                <div className="flex gap-4">
                                    {socials.map((social) => (
                                        <motion.a
                                            key={social.label}
                                            href={social.href}
                                            whileHover={{ scale: 1.2, y: -3 }}
                                            className="p-3 rounded-full glass-card hover-glow text-muted-foreground hover:text-primary transition-colors"
                                        >
                                            <social.icon className="w-6 h-6" />
                                        </motion.a>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Availability Badge */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: 1.1 }}
                                className="glass-card rounded-xl p-6"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                                        <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75" />
                                    </div>
                                    <span className="font-medium">
                                        Available for freelance work
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-2">
                                    Currently accepting new projects. Let's
                                    build something amazing together!
                                </p>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;
