import { Beyond, TeamsAtStrip } from "@/components/one/HomeExtras";
import { OneContact, OneExperience, OneHero, OneKindWords, OneProof, OneWork } from "@/components/one/Sections";

/** Home: short previews only. Who I am with three numbers, the tools, three companies, the offer chart and two quotes, the journey in three lines, and how to reach me. */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="relative outline-none">
      <OneHero />
      <OneWork />
      <OneExperience />
      <OneProof />
      <OneKindWords />
      <TeamsAtStrip />
      <Beyond />
      <OneContact />
    </main>
  );
}
