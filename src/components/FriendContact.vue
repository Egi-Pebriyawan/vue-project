<template>
  <div class="friend-contact">
    <h2>{{ friend.name }}</h2>
    <button @click="toggleDetails">{{ detailsAreVisible ? "Hide" : "Show" }} Details</button>
    <p v-if="detailsAreVisible">Phone: {{ friend.phone }}</p>
    <p v-if="detailsAreVisible">Email: {{ friend.email }}</p>
  </div>
</template>

<script>
export default {
  name: "FriendContact",
  data() {
    return {
      friend: {
        id: 1,
        name: "Aulia Febriyanti",
        phone: "+62 812 3456 7890",
        email: "aulia.Febriyanti@example.com",
      },
      detailsAreVisible: false,
    };
  },
  methods: {
    toggleDetails() {
      this.detailsAreVisible = !this.detailsAreVisible;
    },
  },
};
</script>

<style scoped>
.friend-contact {
  border: 1px solid #191818;
  padding: 1.2rem;
  margin: 1rem auto;
  border-radius: 8px;
  background-color: #f5f7fa;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  width: 80%;
  max-width: 400px;
  text-align: center;
}

.friend-contact:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  background-color: #ffffff;
}

h2 {
  margin: 0 0 0.8rem 0;
  color: #333;
  font-size: 1.3rem;
  font-weight: 600;
}

button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  cursor: pointer;
  border-radius: 6px;
  font-weight: 500;
  transition: background-color 0.3s ease;
  margin-bottom: 0.8rem;
}

button:hover {
  background-color: #359c6d;
}

p {
  margin: 0.5rem 0;
  padding: 0.4rem 0.8rem;
  background-color: #eef2f7;
  border-radius: 4px;
  font-size: 0.9rem;
  color: #444;
}
</style>
