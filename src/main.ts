import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";

// 测试add
import { add } from "./add";
console.log(add(1, 2));

const pinia = createPinia();

createApp(App).use(pinia).mount("#app");
