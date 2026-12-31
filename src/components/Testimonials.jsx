
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";

// ==========================================
// TESTIMONIAL DATA
// ==========================================

const testimonials = [
  {
    id: 1,
    name: "Udit Agarwal",
    company: "Global Head of Partnerships & Marketing, Exotel",
    logo: "/assets/logos/Exotel.svg",
    feedback: [
      "Imprexive has been a valued end-to-end marketing partner to Exotel, supporting our marketing initiatives across events, exhibitions, brand activations and digital storytelling. Their ability to seamlessly integrate digital marketing with impactful on-ground brand experiences enables us to build and maintain a consistent brand presence across multiple customer touchpoints.",
      "We appreciate their collaborative approach, versatility and commitment to delivering across diverse marketing requirements. Their ability to understand our objectives and translate them into effective marketing experiences makes them a trusted partner in supporting our year-round initiatives.",
    ],
  },
  {
    id: 2,
    name: "Manpreet Sachdeva",
    company: "Head of India Marketing, Akamai",
    logo: "/assets/logos/Akamai.svg",
    feedback: [
      "Working with iMprexive Marketing Solutions Pvt. Ltd. has been a great experience. Their team has been proactive, collaborative, and committed to delivering impactful marketing campaigns. Their flexibility and attention to detail have been valuable in executing our initiatives and bringing our vision to life.",
    ],
  },
  {
    id: 3,
    name: "Atul Sharma",
    company: "Sr. Director Marketing | APAC GTM Strategy, CockroachDB",
    logo: "/assets/logos/CockroachDB.svg",
    feedback: [
      "The iMprexive team did a fantastic job bringing CockroachDB to life at Global FinTech Fest (GFF). From creative development and planning to overall event execution and on-ground support, the team was highly professional, agile and detail-oriented. Their ability to translate ideas into impactful experiences and manage the process seamlessly from concept to delivery made a real difference. We value their collaborative approach and commitment to delivering successful initiatives, and look forward to working together on many more. Keep up the good work, Imprexive!",
    ],
  },
  {
    id: 4,
    name: "Ravi Kumar",
    company: "RIB",
    logo: "/assets/logos/RIB-Software.svg",
    feedback: [
      "Imprexive has been a valued strategic partner in strengthening our marketing efforts and bringing our vision to life. Their ability to understand our business priorities, bring fresh perspectives, and translate ideas into impactful marketing initiatives reflects a strong blend of strategic thinking and creative excellence. Their collaborative approach, attention to detail, and consistent commitment to quality make them a trusted partner and a natural extension of our team.",
    ],
  },
  {
    id: 5,
    name: "Venugopal Desai",
    company: "Head of Partner Marketing - Asia Pacific, Google",
    logo: "/assets/logos/Google.svg",
    feedback: [
      "Imprexive Marketing Solutions has been a valued partner in bringing our marketing initiatives to life. Their ability to translate business objectives into impactful experiences, coupled with their creative approach, executional excellence, and strong attention to detail, sets them apart. The team demonstrates a clear understanding of our requirements, brings a collaborative and solution-oriented mindset, and consistently strives to deliver meaningful outcomes. Their versatility, responsiveness, and commitment to excellence make them a trusted partner in supporting our marketing and engagement objectives.",
    ],
  },
  {
    id: 6,
    name: "Rina Tang",
    company: "Head of Channel Marketing, APJC | Infoblox",
    logo: "",
    feedback: [
      "Working with Imprexive has been a great experience. Their team is creative, committed and highly responsive, always taking the time to understand our marketing objectives and translate them into impactful marketing initiatives. I particularly appreciate their flexibility, attention to detail and willingness to go the extra mile to ensure things are delivered well. They have been a valued marketing partner, and I look forward to seeing them continue to grow and achieve greater success with their new brand identity.",
    ],
  },
  {
    id: 7,
    name: "Neeraj Chhabria",
    company: "Head of Regional Marketing, APAC | Trimble Inc.",
    logo: "/assets/logos/Trimble.svg",
    feedback: [
      "Imprexive has been a valued and trusted partner to Trimble over the years, consistently supporting our events and many other marketing initiatives end to end, including flagship engagements such as Tekla User Days (TUD), the Trimble Confidence Summit, the Trimble PowerConnect Tour. Their ability to understand our objectives and translate them into impactful experiences, coupled with their attention to detail, flexibility and commitment to excellence, has made them an extremely reliable partner for our event and campaign management requirements. The continued engagement of Trimble teams with Imprexive across multiple initiatives is a testament to the trust we have built and the value they bring to our partnership. They are truly an integral part of the Trimble team!",
    ],
  },
  {
    id: 8,
    name: "Adishri Charla",
    company: "Senior Vice President – Marketing, Peoplestrong",
    logo: "/assets/logos/PS.svg",
    feedback: [
      "Imprexive has been a collaborative partner in bringing our marketing ideas to life across events and exhibitions. From managing campaign execution to translating our brand objectives into engaging experiences, the team brings together creative thinking, coordination and on-ground delivery. Their ability to support both digital and physical brand touchpoints makes them a valuable partner in bringing our initiatives to life.",
    ],
  },
  {
    id: 9,
    name: "Rohan Bhadgaonkar",
    company: "Etihad Airways",
    logo: "",
    feedback: [
      "Imprexive has been a valued partner for Etihad across our year-round engagements in India, consistently bringing premium brand experiences to life. From new destination launches and high-profile networking engagements to corporate activations, the team has played an integral role in delivering key milestones with a strong focus on experience design, attention to detail and seamless execution.",
      "Their ability to translate our brand vision into distinctive and exclusive experiences has made them a trusted and valuable partner across these important occasions.",
    ],
  },
  {
    id: 10,
    name: "Kaustubh Chandra (KC)",
    company: "Chief Marketing Officer India | ServiceNow",
    logo: "/assets/logos/ServiceNow.svg",
    feedback: [
      "Imprexive Marketing Solutions has been a valued partner to ServiceNow, bringing together strategy, creativity and execution to deliver meaningful experiences across customer engagements, internal programs and events.",
      "We truly appreciate their collaborative spirit, attention to detail and commitment, and look forward to creating many more impactful experiences together.",
    ],
  },
];

// ==========================================
// GRADIENT
// ==========================================

const gradient =
  "linear-gradient(90deg,#7334E4 0%,#8B31D3 23%,#B52BB5 42%,#ED2689 61%,#FF9222 100%)";

// ==========================================
// TESTIMONIAL COMPONENT
// ==========================================

export default function Testimonials() {
  const sectionRef = useRef(null);

  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // ==========================================
  // AUTOPLAY ONLY WHEN SECTION IS VISIBLE
  // ==========================================

useEffect(() => {
  if (!swiperInstance || !sectionRef.current) return;

  const section = sectionRef.current;

  const stopAutoplay = () => {
    if (
      !swiperInstance.destroyed &&
      swiperInstance.autoplay
    ) {
      swiperInstance.autoplay.stop();
    }
  };

  const startAutoplay = () => {
    if (
      !swiperInstance.destroyed &&
      swiperInstance.autoplay
    ) {
      swiperInstance.autoplay.start();
    }
  };

  stopAutoplay();

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        startAutoplay();
      } else {
        stopAutoplay();
      }
    },
    {
      threshold: 0.2,
    }
  );

  observer.observe(section);

  return () => {
    observer.disconnect();
    stopAutoplay();
  };
}, [swiperInstance]);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
    >
      <div className="mx-auto w-full max-w-[1440px]">

        {/* Heading */}
        <div className="mb-10 text-center">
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

        {/* Slider Wrapper */}
        <div className="relative mx-auto w-full max-w-[1100px]">

          {/* Testimonial Card */}
          <div
            className="overflow-hidden rounded-2xl text-center text-white shadow-sm"
            style={{ background: gradient }}
          >
            <Swiper
              modules={[Autoplay]}
              onSwiper={setSwiperInstance}
              onSlideChange={(swiper) =>
                setActiveIndex(swiper.realIndex)
              }
              slidesPerView={1}
              loop={true}
              speed={650}
              autoHeight={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              className="w-full"
            >
              {testimonials.map((item) => (
                <SwiperSlide
                  key={item.id}
                  className="h-auto"
                >
                  <div className="flex h-auto w-full flex-col items-center justify-center px-7 py-10 sm:px-12 sm:py-12 lg:px-20 lg:py-14">

                    {/* Feedback */}
                    <div className="mx-auto w-full max-w-[900px] space-y-4 break-words font-dm text-sm leading-6 text-white/95 sm:space-y-5 sm:text-base sm:leading-7">
                      {item.feedback.map((paragraph, index) => (
                        <p key={index}>
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {/* Author */}
                    <div className="mt-7 flex w-full shrink-0 flex-col items-center">
                      <h3 className="font-manrope text-base font-bold sm:text-lg">
                        {item.name}
                      </h3>

                      <p className="mt-1 max-w-[500px] break-words px-2 font-dm text-xs font-medium leading-5 text-white/85 sm:text-sm">
                        {item.company}
                      </p>
                    </div>

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Previous Arrow */}
          <button
            type="button"
            onClick={() => swiperInstance?.slidePrev()}
            aria-label="Previous testimonial"
            className="absolute left-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white shadow-md backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#7334E4] sm:-left-5 sm:h-11 sm:w-11"
          >
            <ChevronLeft size={21} strokeWidth={2} />
          </button>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={() => swiperInstance?.slideNext()}
            aria-label="Next testimonial"
            className="absolute right-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white shadow-md backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#7334E4] sm:-right-5 sm:h-11 sm:w-11"
          >
            <ChevronRight size={21} strokeWidth={2} />
          </button>

        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => swiperInstance?.slideToLoop(index)}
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
