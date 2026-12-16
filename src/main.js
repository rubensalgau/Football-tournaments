import { createApp } from "vue"
import App from "./App.vue"
import router from "./router.js"
import "./style.css"
import "bootstrap-icons/font/bootstrap-icons.css"

createApp(App).use(router).mount("#app")
