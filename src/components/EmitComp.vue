<script setup lang="ts">
type ListItem = {
  id: number;
  name: string;
};
type Emits = {
  (e: "get-msg", msg: string): void;
  (e: "get-list", list: ListItem[]): void;
};

const emit = defineEmits<Emits>();

const clickHandler = (): void => {
  emit("get-msg", "Hello from EmitComp");
};

const getList = (): void => {
  emit("get-list", [
    { id: 1001, name: "David" },
    { id: 1002, name: "Eve" },
    { id: 1003, name: "Frank" },
  ]);
};
</script>

<template>
  <div>
    <button @click="clickHandler">Click Me</button>
    <br />
    <button @click="getList">getList</button>
  </div>
</template>

<style scoped></style>
