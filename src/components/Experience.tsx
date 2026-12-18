import ExperienceCard from "./common/ExperienceCard";

const Experience = () => {
  const experiences = [
    {
      role: "Software Engineer",
      company: "University of Florida",
      website: "https://rcrec-ona.ifas.ufl.edu/",
      period: "May 2025 - Present",
      description:
        "I built software that turned agricultural and environmental research into something people could act on. Growers got a clearer picture of when to harvest. Researchers could explore decades of water-quality data by location, and questions about data could be asked in plain English. My work covered the whole path, from raw data to the screen, along with the infrastructure that kept it dependable. The goal was better decisions about crops, land, and water, with no technical background required.",
    },
    {
      role: "Software Engineer Intern",
      company: "The Commons XR",
      website: "https://thecommonsxr.com/",
      period: "Jan 2025 - May 2025",
      description:
        "I worked across the stack on the things users only noticed when they failed: access, speed, and reliability. I led a rework of the permissions system, from identifying the problem and proposing the plan to coordinating the changes with frontend, backend, and product. I also helped make errors easier to catch, recovery faster, and releases more predictable. The role taught me to explain decisions clearly, earn trust through small wins, and own a problem until it was resolved.",
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 duration-[2000ms]"
      data-animate="true"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Work Experience
        </h2>
        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
