import { createApp } from "vue";
import App from "./App.vue"; // 'App' ini nama bebas
import FriendContact from "./components/FriendContact.vue";

const app = createApp(App); // Kita buat instance-nya dulu

// Sekarang kita tempelkan komponen global ke instance 'app'
app.component("FriendContact", FriendContact);

// Terakhir, baru kita tampilkan ke layar
app.mount("#app");
