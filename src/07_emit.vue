<script setup lang="ts">
import EmitComp from "./components/EmitComp.vue";

const getMsg = (msg: string): void => {
  console.log(msg);
};

type ListItem = {
  id: number;
  name: string;
};
const getList = (list: ListItem[]): void => {
  console.log(list);
};
</script>

<template>
  <div>
    <EmitComp @get-msg="getMsg" @get-list="getList" />
  </div>
</template>

<style scoped></style>
