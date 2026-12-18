import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const testimonials = [
  {
    id: 1,
    name: "Udit Agarwal",
    company: "Global Head of Partnerships & Marketing, Exotel",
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
      "Working with iMprexive Marketing Solutions Pvt. Ltd. has been a great experience. Their team has been proactive, collaborative, and committed to delivering impactful marketing campaigns. Their flexibility and attention to detail have been valuable in executing our initiatives and bringing our vision to life.",
    ],
  },
  {
    id: 3,
    name: "Atul Sharma",
    company: "Sr. Director Marketing | APAC GTM Strategy, CockroachDB",
    feedback: [
      "The iMprexive team did a fantastic job bringing CockroachDB to life at Global FinTech Fest (GFF). From creative development and planning to overall event execution and on-ground support, the team was highly professional, agile and detail-oriented. Their ability to translate ideas into impactful experiences and manage the process seamlessly from concept to delivery made a real difference. We value their collaborative approach and commitment to delivering successful initiatives, and look forward to working together on many more. Keep up the good work, Imprexive!",
    ],
  },
  {
    id: 4,
    name: "Atul Sharma",
    company: "RIB",
    feedback: [
      "Imprexive has been a valued strategic partner in strengthening our marketing efforts and bringing our vision to life. Their ability to understand our business priorities, bring fresh perspectives, and translate ideas into impactful marketing initiatives reflects a strong blend of strategic thinking and creative excellence. Their collaborative approach, attention to detail, and consistent commitment to quality make them a trusted partner and a natural extension of our team.",
    ],
  },
  {
    id: 5,
    name: "Venugopal Desai",
    company: "Head of Partner Marketing - Asia Pacific, Google",
    feedback: [
      "Imprexive Marketing Solutions has been a valued partner in bringing our marketing initiatives to life. Their ability to translate business objectives into impactful experiences, coupled with their creative approach, executional excellence, and strong attention to detail, sets them apart. The team demonstrates a clear understanding of our requirements, brings a collaborative and solution-oriented mindset, and consistently strives to deliver meaningful outcomes. Their versatility, responsiveness, and commitment to excellence make them a trusted partner in supporting our marketing and engagement objectives.",
    ],
  },
  {
    id: 6,
    name: "Rina Tang",
    company: "Head of Channel Marketing, APJC | Infoblox",
    feedback: [
      "Working with Imprexive has been a great experience. Their team is creative, committed and highly responsive, always taking the time to understand our marketing objectives and translate them into impactful marketing initiatives. I particularly appreciate their flexibility, attention to detail and willingness to go the extra mile to ensure things are delivered well. They have been a valued marketing partner, and I look forward to seeing them continue to grow and achieve greater success with their new brand identity.",
    ],
  },
  {
    id: 7,
    name: "Neeraj Chhabria",
    company: "Head of Regional Marketing, APAC | Trimble Inc.",
    feedback: [
      "Imprexive has been a valued and trusted partner to Trimble over the years, consistently supporting our events and many other marketing initiatives end to end, including flagship engagements such as Tekla User Days (TUD), the Trimble Confidence Summit, the Trimble PowerConnect Tour. Their ability to understand our objectives and translate them into impactful experiences, coupled with their attention to detail, flexibility and commitment to excellence, has made them an extremely reliable partner for our event and campaign management requirements. The continued engagement of Trimble teams with Imprexive across multiple initiatives is a testament to the trust we have built and the value they bring to our partnership. They are truly an integral part of the Trimble team!",
    ],
  },
  {
    id: 8,
    name: "Adishri Charla",
    company: "Senior Vice President – Marketing, Peoplestrong",
    feedback: [
      "Imprexive has been a collaborative partner in bringing our marketing ideas to life across events and exhibitions. From managing campaign execution to translating our brand objectives into engaging experiences, the team brings together creative thinking, coordination and on-ground delivery. Their ability to support both digital and physical brand touchpoints makes them a valuable partner in bringing our initiatives to life.",
    ],
  },
  {
    id: 9,
    name: "Rohan Bhadgaonkar",
    company: "Etihad Airways",
    feedback: [
      "Imprexive has been a valued partner for Etihad across our year-round engagements in India, consistently bringing premium brand experiences to life. From new destination launches and high-profile networking engagements to corporate activations, the team has played an integral role in delivering key milestones with a strong focus on experience design, attention to detail and seamless execution.",
      "Their ability to translate our brand vision into distinctive and exclusive experiences has made them a trusted and valuable partner across these important occasions.",
    ],
  },
  {
    id: 10,
    name: "Kaustubh Chandra (KC)",
    company: "Chief Marketing Officer India | ServiceNow",
    feedback: [
      "Imprexive Marketing Solutions has been a valued partner to ServiceNow, bringing together strategy, creativity and execution to deliver meaningful experiences across customer engagements, internal programs and events.",
      "We truly appreciate their collaborative spirit, attention to detail and commitment, and look forward to creating many more impactful experiences together.",
    ],
  },
];

const gradient =
  "linear-gradient(90deg,#7334E4 0%,#8B31D3 23%,#B52BB5 42%,#ED2689 61%,#FF9222 100%)";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const total = testimonials.length;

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

        {/* Testimonial Card with locked height via overlapping grid */}
        <div
          className="relative mx-auto grid rounded-2xl px-5 py-8 text-center text-white shadow-sm sm:px-10 sm:py-10 lg:mx-24 lg:px-16 lg:py-12 xl:mx-48"
          style={{ background: gradient }}
        >
          {testimonials.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <motion.div
                key={item.id}
                aria-hidden={!isActive}
                initial={false}
                animate={
                  reduceMotion
                    ? { opacity: isActive ? 1 : 0 }
                    : {
                        opacity: isActive ? 1 : 0,
                        y: isActive ? 0 : 12,
                      }
                }
                transition={{
                  duration: 0.35,
                  ease: "easeOut",
                }}
                className={`col-start-1 row-start-1 mx-auto flex w-full max-w-[1100px] flex-col items-center justify-center ${
                  isActive ? "pointer-events-auto z-10" : "pointer-events-none z-0"
                }`}
              >
                <div className="space-y-5 font-dm text-sm leading-6 text-white/95 sm:text-base sm:leading-7">
                  {item.feedback.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 flex flex-col items-center">
                  <h3 className="mt-3 font-manrope text-base font-bold sm:text-lg md:text-2xl">
                    {item.name},
                    <br />
                    <span className="text-sm font-semibold">
                      {item.company}
                    </span>
                  </h3>
                </div>
              </motion.div>
            );
          })}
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
