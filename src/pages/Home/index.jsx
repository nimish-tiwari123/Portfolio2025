import InfiniteMarquee from "../../components/section/Marquee";
import ClientStories from "./ClientStories";
import HeroSection from "./HeroSection";
import ProjectSection from "./ProjectSection";
import ProfileSection from "./ProfileSection";
import TechStack from "./TechStack";

const Home = () => {
  const stats = [
    "2.5+ / year experience",
    "25+ / project completed",
    "2.5+ / year experience",
    "25+ / project completed",
  ];
  const stats2 = [
    "Healthcare",
    "SaaS Solutions",
    "Portfolio",
    "Landing Pages",
    "Ecommerce Platforms",
    "Entertainment",
    "Food & Restaurants",
    "Fitness & Wellness",
    "Travel & Tourism",
    "Event Management",
    "Music & Entertainment",
    "Social Media Apps",
    "Sports & Recreation"
  ];
  return (
    <main id="home">
      <HeroSection />
      <InfiniteMarquee items={stats} speed={45} gap={56} />
      <ProjectSection />
      <ProfileSection />
      <TechStack />
      <ClientStories />
      <InfiniteMarquee items={stats2} speed={45} gap={56} />
    </main>
  );
};

export default Home;
