
import { motion, useReducedMotion } from "motion/react";

const teamMembers = [
  {
    id: 1,
    name: "Alex Morgan",
    designation: "Creative Director",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Sophia Williams",
    designation: "Marketing Manager",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Daniel Smith",
    designation: "Event Manager",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: 4,
    name: "Olivia Brown",
    designation: "Business Development",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 5,
    name: "James Wilson",
    designation: "Operations Manager",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    id: 6,
    name: "Emily Davis",
    designation: "Graphic Designer",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 7,
    name: "Ryan Taylor",
    designation: "Production Manager",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    id: 8,
    name: "Isabella Clark",
    designation: "Client Relations",
    image: "https://randomuser.me/api/portraits/women/79.jpg",
  },
];

export default function MeetOurTeam() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full overflow-hidden bg-white px-5 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-24">

      {/* Section Heading */}
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <span className="mb-4 inline-block font-dm text-sm font-semibold uppercase tracking-[0.2em] text-[#9234D5]">
          The People Behind Our Work
        </span>

        <h2 className="font-manrope text-4xl font-extrabold tracking-tight text-[#061A32] sm:text-5xl lg:text-6xl">
          Meet Our{" "}
          <span className="bg-[linear-gradient(90deg,#7334E4_0%,#8B31D3_23%,#B52BB5_42%,#ED2689_61%,#FF9222_100%)] bg-clip-text text-transparent">
            Team
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl font-dm text-base leading-relaxed text-gray-500 sm:text-lg">
          Meet the passionate people behind our ideas, creativity, and
          unforgettable experiences.
        </p>
      </div>

      {/* Team Members Grid */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-5 lg:gap-6">

        {teamMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group min-w-0"
          >
            {/* Profile Image */}
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-2xl bg-[#F3EFF9]">
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Bottom Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>

            {/* Member Details */}
            <div className="mt-5">
              <h3 className="break-words font-manrope text-lg font-bold text-[#061A32] transition-colors duration-300 group-hover:text-[#9234D5] sm:text-xl">
                {member.name}
              </h3>

              <p className="mt-1.5 break-words font-dm text-sm font-medium leading-relaxed text-gray-500">
                {member.designation}
              </p>
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
