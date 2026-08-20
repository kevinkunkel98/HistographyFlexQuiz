<script lang="ts">
  import people from "../../data/people.json";
  import type { QuizRound } from "../../lib/quiz-types";
  import QuizEngine from "../QuizEngine.svelte";
  import WorldMapDots from "../WorldMapDots.svelte";
  import Portrait from "../Portrait.svelte";

  const portraitModules = import.meta.glob("../../assets/portraits/*.{jpg,png}", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>;

  function portraitUrl(id: string): string {
    const match = Object.entries(portraitModules).find(([path]) => path.includes(`/${id}.`));
    return match?.[1] ?? "";
  }

  interface PersonData {
    name: string;
    portraitSrc: string;
    birth: { lat: number; lon: number; date: string; place: string };
    death: { lat: number; lon: number; date: string; place: string };
  }

  const rounds: QuizRound<PersonData>[] = people.map((p) => ({
    id: p.id,
    accepted: [p.name, ...p.aliases],
    solutionTitle: p.name,
    solutionSubtitle: `${p.birth.date} (${p.birth.place}) – ${p.death.date} (${p.death.place})`,
    trivia: p.trivia,
    data: { name: p.name, portraitSrc: portraitUrl(p.id), birth: p.birth, death: p.death },
  }));
</script>

<QuizEngine category="people" categoryLabel="Born & Died — Who Is This?" {rounds}>
  {#snippet question(round: QuizRound<PersonData>)}
    <WorldMapDots birth={round.data.birth} death={round.data.death} />
  {/snippet}
  {#snippet solutionImage(round: QuizRound<PersonData>)}
    <Portrait src={round.data.portraitSrc} name={round.data.name} />
  {/snippet}
</QuizEngine>
