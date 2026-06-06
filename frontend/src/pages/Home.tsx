import Hero from '../components/home/Hero';
import SkillsPreview from '../components/home/SkillsPreview';
import FeaturedProjects from '../components/home/FeaturedProjects';
import ContactPreview from '../components/home/ContactPreview';

export default function Home() {
  return (
    <div className="pt-28">
      <Hero />
      <SkillsPreview />
      <FeaturedProjects />
      <ContactPreview />
    </div>
  );
}
