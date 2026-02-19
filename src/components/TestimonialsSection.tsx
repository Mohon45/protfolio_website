import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
    {
        name: "Jhanker Mahbub",
        role: "CEO, Programming Hero",
        content:
            "Md.Mohon has completed a rigorous amountof javascript, HTML, CSS, React. Also completed three projects in React and performed among the top 5% of the class. We found Md. Mohon hard Working, dedicated and quick learner, who can finish the assigned task on time.",
        rating: 5,
        avatar: "https://i.ibb.co/1L6vWwz/jhanker-mahbub.png",
    },
    {
        name: "Md. Alam Hossain",
        role: "Product Manager, Bio-Xin",
        content:
            "Working with this developer transformed our product development process. The backend systems are robust, scalable, and well-documented. Their expertise in Node.js and PostgreSQL is truly impressive.",
        rating: 5,
        avatar: "https://i.ibb.co/K5rZqKR/alom-vai.jpg",
    },
    {
        name: "Ahsanul Haque Romman",
        role: "Backend Developer",
        content:
            "A true full-stack professional who understands both the technical and business aspects. They built our MVP in record time, allowing us to launch and iterate quickly. The React frontend is beautiful and performant.",
        rating: 5,
        avatar: "https://i.ibb.co/GdbZCBL/ahsan250x250.jpg",
    },
    {
        name: "Mr. Winsless",
        role: "CEO, Taino System Inc",
        content:
            "Outstanding technical skills combined with excellent leadership qualities. Led our backend team to deliver a complex real-time system. The code quality and documentation are top-notch.",
        rating: 5,
        avatar: "https://static.vecteezy.com/system/resources/thumbnails/048/216/761/small/modern-male-avatar-with-black-hair-and-hoodie-illustration-free-png.png",
    },
];

const TestimonialsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [activeIndex, setActiveIndex] = useState(0);

    const nextTestimonial = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setActiveIndex(
            (prev) => (prev - 1 + testimonials.length) % testimonials.length
        );
    };

    return (
        <section id="testimonials" className="section-padding relative">
            <div className="container mx-auto px-4">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.2 }}
                            className="font-mono text-primary text-sm"
                        >
                            &lt;Testimonials /&gt;
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 }}
                            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4"
                        >
                            What Clients Say
                        </motion.h2>
                    </div>

                    {/* Testimonial Carousel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.4 }}
                        className="relative"
                    >
                        <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
                            {/* Quote Icon */}
                            <Quote className="absolute top-6 left-6 w-12 h-12 text-primary/20" />

                            {/* Content */}
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="relative z-10"
                            >
                                {/* Rating */}
                                <div className="flex justify-center gap-1 mb-6">
                                    {[
                                        ...Array(
                                            testimonials[activeIndex].rating
                                        ),
                                    ].map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-5 h-5 fill-primary text-primary"
                                        />
                                    ))}
                                </div>

                                {/* Quote */}
                                <p className="text-lg md:text-xl text-center text-muted-foreground mb-8 leading-relaxed">
                                    "{testimonials[activeIndex].content}"
                                </p>

                                {/* Author */}
                                <div className="text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl font-bold text-primary-foreground">
                                        <img
                                            className="w-full h-full object-cover rounded-full"
                                            src={
                                                testimonials[activeIndex].avatar
                                            }
                                            // alt={testimonials[activeIndex].name}
                                        />
                                    </div>
                                    <h4 className="text-lg font-bold">
                                        {testimonials[activeIndex].name}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        {testimonials[activeIndex].role}
                                    </p>
                                </div>
                            </motion.div>

                            {/* Navigation Arrows */}
                            <button
                                onClick={prevTestimonial}
                                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass-card hover:bg-primary/10 transition-colors"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>
                            <button
                                onClick={nextTestimonial}
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass-card hover:bg-primary/10 transition-colors"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Dots Indicator */}
                        <div className="flex justify-center gap-2 mt-6">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-all ${
                                        index === activeIndex
                                            ? "w-8 bg-primary"
                                            : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                                    }`}
                                />
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
