<script lang="ts">
  import countries from "../../data/countries.json";
  import type { QuizRound } from "../../lib/quiz-types";
  import QuizEngine from "../QuizEngine.svelte";
  import FlagCard from "../FlagCard.svelte";

  const flagModules = import.meta.glob("../../../node_modules/flag-icons/flags/4x3/*.svg", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>;

  function flagUrl(iso2: string): string {
    const key = `../../../node_modules/flag-icons/flags/4x3/${iso2}.svg`;
    return flagModules[key] ?? "";
  }

  interface CapitalData {
    iso2: string;
    countryName: string;
  }

  const rounds: QuizRound<CapitalData>[] = countries.map((c) => ({
    id: c.iso2,
    accepted: [c.capital, ...c.capitalAliases],
    solutionTitle: c.capital,
    solutionSubtitle: `Capital of ${c.name}`,
    trivia: c.trivia,
    data: { iso2: c.iso2, countryName: c.name },
  }));
</script>

<QuizEngine category="capitals" categoryLabel="Guess the Capital From the Flag" {rounds}>
  {#snippet question(round: QuizRound<CapitalData>)}
    <FlagCard src={flagUrl(round.data.iso2)} alt="Flag of {round.data.countryName}" />
  {/snippet}
</QuizEngine>
