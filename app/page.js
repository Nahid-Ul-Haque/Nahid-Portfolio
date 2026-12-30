import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SelectedWorks from "@/components/SelectedWorks";
import CareerTrajectory from "@/components/CareerTrajectory";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

const experience = [
  {
    role: "Junior Web Developer",
    company: "NexByte Technologies Ltd",
    employmentType: "Full-time",
    period: "Jun 2026 - Nov 2026",
    duration: "6 mos",
    location: "Dhaka, Bangladesh",
    highlights: [
      "Developed responsive front-end features using React.js and JavaScript.",
      "Took on back-end work in the later part of the role with Node.js, Express.js and MongoDB.",
    ],
  },
  {
    role: "Web Developer",
    company: "MRAM Technologies Ltd",
    employmentType: "Internship",
    period: "Sep 2022 - Dec 2022",
    duration: "4 mos",
    location: "Bangladesh",
    highlights: [
      "Developed and maintained responsive web interfaces using React.js.",
      "Collaborated on back-end development with Node.js and MongoDB to integrate data with the UI.",
    ],
  },
  {
    role: "Web Developer",
    company: "Source Code Ltd.",
    employmentType: "Full-time",
    period: "Feb 2022 - Jun 2022",
    duration: "5 mos",
    location: "Dhaka, Bangladesh",
    highlights: [
      "Designed and built dynamic web components with React.js.",
      "Optimized application performance and delivered features with the team on deadline.",
    ],
  },
];

const education = [
  {
    institution: "Institute Of Science & Technology, Dhaka",
    degree:
      "Bachelor of Science (B.Sc.), Electrical, Electronics and Communications Engineering",
    period: "2018 - 2024",
  },
  {
    institution: "Tejgaon College",
    degree: "Science",
    period: "2015 - 2017",
  },
  {
    institution: "Motijheel Model High School & College",
    degree: "Science",
    period: "2013 - 2015",
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero profile={profile} />
        <SelectedWorks projects={projects} />
        <CareerTrajectory
          experience={experience}
          education={education}
          // story={story}
        />
        <ContactSection contact={profile.contact} location={profile.location} />
      </main>
      <Footer profile={profile} />
    </>
  );
}
