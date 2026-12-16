<script setup>
defineProps({ tournaments: Array, selectedId: Number })
const emit = defineEmits(["select"])
</script>

<template>
  <label class="block">
    Turneu
    <!-- The value from a select is text; the ids are numbers -->
    <select
      :value="selectedId"
      class="mt-1 w-full rounded-lg border border-slate-400 bg-white px-3 py-2"
      @change="emit('select', Number($event.target.value))"
    >
      <option v-for="tournament of tournaments" :key="tournament.id" :value="tournament.id">
        {{ tournament.name }} ({{ tournament.format }})
      </option>
    </select>
  </label>
</template>
