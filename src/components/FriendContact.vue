<template>
  <div class="friend-contact">
    <h2>{{ friend.name }}</h2>
    <button @click="toggleDetails">More Details</button>
    <p v-if="showDetails">Phone: {{ friend.phone }}</p>
    <p v-if="showDetails">Email: {{ friend.email }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showDetails: false,
      friend: {
        name: "Aulia Febriyanti",
        phone: "+62 812 3456 7890",
        email: "aulia.febriyanti@example.com",
      },
    };
  },

  methods: {
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
  },
};
</script>
