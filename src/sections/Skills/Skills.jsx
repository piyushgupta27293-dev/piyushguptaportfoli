import { skillCategories } from '../../data/skills';
import { SectionTitle } from '../../components/common/SectionTitle';
import { SkillCard } from '../../components/cards/SkillCard';

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="What I Work With"
        title="Technical"
        highlight="Skills"
        subtitle="Languages, databases, core CS concepts, and developer tools I use to build reliable software."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <SkillCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
