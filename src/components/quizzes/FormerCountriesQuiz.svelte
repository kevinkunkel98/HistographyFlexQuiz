<script lang="ts">
  import formerCountries from "../../data/formerCountries.json";
  import type { QuizRound } from "../../lib/quiz-types";
  import QuizEngine from "../QuizEngine.svelte";
  import FlagCard from "../FlagCard.svelte";

  const flagModules = import.meta.glob("../../assets/flags/former/*.svg", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>;

  function flagUrl(id: string): string {
    const key = `../../assets/flags/former/${id}.svg`;
    return flagModules[key] ?? "";
  }

  interface FormerData {
    flagId: string;
    name: string;
  }

  const rounds: QuizRound<FormerData>[] = formerCountries.map((c) => ({
    id: c.id,
    accepted: [c.name, ...c.aliases],
    solutionTitle: c.name,
    solutionSubtitle: c.existed,
    trivia: c.trivia,
    data: { flagId: c.id, name: c.name },
  }));
</script>

<QuizEngine category="former-countries" categoryLabel="Guess the Former Country From the Flag" {rounds}>
  {#snippet question(round: QuizRound<FormerData>)}
    <FlagCard src={flagUrl(round.data.flagId)} alt="Flag of {round.data.name}" />
  {/snippet}
</QuizEngine>
