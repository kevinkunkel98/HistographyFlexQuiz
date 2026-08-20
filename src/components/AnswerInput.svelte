<script lang="ts">
  let {
    value = $bindable(""),
    disabled = false,
    placeholder = "Type your answer…",
    onSubmit,
  }: {
    value?: string;
    disabled?: boolean;
    placeholder?: string;
    onSubmit: () => void;
  } = $props();

  let inputEl: HTMLInputElement | undefined = $state();

  export function focus() {
    inputEl?.focus();
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Enter") onSubmit();
  }
</script>

<form class="answer-input" onsubmit={(e) => { e.preventDefault(); onSubmit(); }}>
  <input
    bind:this={inputEl}
    type="text"
    autocomplete="off"
    spellcheck="false"
    bind:value
    {disabled}
    {placeholder}
    onkeydown={handleKeydown}
  />
  <button type="submit" {disabled}>Answer</button>
</form>

<style>
  .answer-input {
    display: flex;
    gap: 0.6rem;
    margin-top: 1.25rem;
  }
  input {
    flex: 1;
    min-width: 0;
  }
</style>
