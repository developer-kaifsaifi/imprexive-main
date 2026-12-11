
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

const testimonials = [
  {
    id: 1,
    name: "Udit Agarwal",
    company: "Exotel",
    
    feedback: [
      "Imprexive has been a valued end-to-end marketing partner to Exotel, supporting our marketing initiatives across events, exhibitions, brand activations and digital storytelling. Their ability to seamlessly integrate digital marketing with impactful on-ground brand experiences enables us to build and maintain a consistent brand presence across multiple customer touchpoints.",
      "We appreciate their collaborative approach, versatility and commitment to delivering across diverse marketing requirements. Their ability to understand our objectives and translate them into effective marketing experiences makes them a trusted partner in supporting our year-round initiatives.",
    ],
  },
  {
    id: 2,
    name: "Manpreet Sachdeva",
    company: "Head of India Marketing, Akamai",
    
    feedback: [
      "Working with iMprexive Marketing Solutions Pvt. Ltd.has been a great experience. Their team has been proactive, collaborative, and committed to delivering impactful marketing campaigns. Their flexibility and attention to detail have been valuable in executing our initiatives and bringing our vision to life.",
    ],
  },
  {
    id: 3,
    name: "Atul Sharma ",
    company: "CockroachDB",
    
    feedback: [
      "The iMprexive team did a fantastic job bringing CockroachDB to life at Global FinTech Fest (GFF). From creative development and planning to overall event execution and on-ground support, the team was highly professional, agile and detail-oriented. Their ability to translate ideas into impactful experiences and manage the process seamlessly from concept to delivery made a real difference. We value their collaborative approach and commitment to delivering successful initiatives, and look forward to working together on many more. Keep up the good work, Imprexive!",
    ],
  },
   {
    id: 4,
    name: "Atul Sharma ",
    company: "RIB",
    
    feedback: [
      "Imprexive has been a valued strategic partner in strengthening our marketing efforts and bringing our vision to life. Their ability to understand our business priorities, bring fresh perspectives, and translate ideas into impactful marketing initiatives reflects a strong blend of strategic thinking and creative excellence. Their collaborative approach, attention to detail, and consistent commitment to quality make them a trusted partner and a natural extension of our team.",
    ],
  },
   {
    id: 5,
    name: "Venugopal Desai ",
    company: "Google",
   
    feedback: [
      "Imprexive Marketing Solutions has been a valued partner in bringing our marketing initiatives to life. Their ability to translate business objectives into impactful experiences, coupled with their creative approach, executional excellence, and strong attention to detail, sets them apart. The team demonstrates a clear understanding of our requirements, brings a collaborative and solution-oriented mindset, and consistently strives to deliver meaningful outcomes. Their versatility, responsiveness, and commitment to excellence make them a trusted partner in supporting our marketing and engagement objectives",
    ],
  },
];

const gradient =
  "linear-gradient(90deg,#7334E4 0%,#8B31D3 23%,#B52BB5 42%,#ED2689 61%,#FF9222 100%)";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const current = testimonials[activeIndex];
  const total = testimonials.length;

  // Auto slide every 5 seconds
  useEffect(() => {
    if (reduceMotion || total <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(interval);
  }, [reduceMotion, total]);

  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="font-manrope text-3xl font-extrabold tracking-tight text-[#17151D] sm:text-4xl lg:text-5xl">
            What Our{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: gradient }}
            >
              Clients Say
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-dm text-sm leading-6 text-gray-600 sm:text-base">
            Hear from leadership teams at global enterprises who have
            scaled their business engagement with us.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="relative mx-auto lg:mx-48 flex min-h-[380px] items-center justify-center overflow-hidden rounded-2xl px-5 py-8 text-center text-white shadow-sm sm:min-h-[360px] sm:px-10 sm:py-10 lg:min-h-[340px] lg:px-16 lg:py-12"
style={{
  background:
    "linear-gradient(90deg,#7334E4 0%,#8B31D3 23%,#B52BB5 42%,#ED2689 61%,#FF9222 100%)",
}} >

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={
                reduceMotion ? false : { opacity: 0, y: 15 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion ? undefined : { opacity: 0, y: -15 }
              }
              transition={{
                duration: 0.35,
                ease: "easeOut",
              }}
              className="mx-auto w-full max-w-[1100px]"
            >
              {/* Feedback */}
              <div className="space-y-5 font-dm text-sm leading-6 text-white/95 sm:text-base sm:leading-7">
                {current.feedback.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Client Profile */}
              <div className="mt-6 flex flex-col items-center">
                

                <h3 className="mt-3 font-manrope text-base font-bold sm:text-lg">
                  {current.name}, {current.company}
                </h3>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot Navigation */}
        <div className="mt-7 flex items-center justify-center gap-2.5">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show testimonial ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 shadow-sm"
                  : "w-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
              style={
                activeIndex === index
                  ? { background: gradient }
                  : undefined
              }
            />
          ))}
        </div>

      </div>
    </section>
  );
}
