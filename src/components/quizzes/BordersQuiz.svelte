<script lang="ts">
  import countries from "../../data/countries.json";
  import borders from "../../data/generated/borders.json";
  import type { QuizRound } from "../../lib/quiz-types";
  import QuizEngine from "../QuizEngine.svelte";
  import BorderSilhouette from "../BorderSilhouette.svelte";

  interface BorderData {
    path: string;
    viewBox: string;
  }

  const rounds: QuizRound<BorderData>[] = countries
    .filter((c) => (borders as Record<string, { path: string; viewBox: string }>)[c.iso2])
    .map((c) => {
      const b = (borders as Record<string, { path: string; viewBox: string }>)[c.iso2];
      return {
        id: c.iso2,
        accepted: [c.name, ...c.aliases],
        solutionTitle: c.name,
        solutionSubtitle: `Capital: ${c.capital}`,
        trivia: c.trivia,
        data: { path: b.path, viewBox: b.viewBox },
      };
    });
</script>

<QuizEngine category="borders" categoryLabel="Guess the Country From Its Borders" {rounds}>
  {#snippet question(round: QuizRound<BorderData>)}
    <BorderSilhouette path={round.data.path} viewBox={round.data.viewBox} />
  {/snippet}
</QuizEngine>
