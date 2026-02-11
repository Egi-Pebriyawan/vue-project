<!-- Template section: Defines the HTML structure of the component -->
<template>
  <!-- Section element containing the friends list -->
  <section>
    <!-- Heading for the friends list -->
    <h1>My Friends</h1>
    <!-- Unordered list to display friends -->
    <ul>
      <!-- Loop through each friend in the friends array and display their information -->
      <li v-for="friend in friends" :key="friend.id">
        <!-- Display friend's name as a subheading -->
        <h2>{{ friend.name }}</h2>
        <!-- Display friend's phone number -->
        <p>Phone: {{ friend.phone }}</p>
        <!-- Display friend's email address -->
        <p>Email: {{ friend.email }}</p>
      </li>
    </ul>
  </section>
</template>

<!-- Script section: Contains the JavaScript logic for the component -->
<script>
export default {
  // Data function that returns reactive data properties for the component
  data() {
    return {
      // Array of friend objects containing id, name, phone, and email properties
      friends: [
        // Friend object with id, name, phone, and email properties - includes Aulia Febriyanti as requested
        {
          id: 1,
          name: "Aulia Febriyanti",
          phone: "+62 812 3456 7890",
          email: "aulia.Febriyanti@example.com",
        },
        // Additional friend object with id, name, phone, and email properties
        {
          id: 2,
          name: "John Doe",
          phone: "+1 234 567 8901",
          email: "john.doe@example.com",
        },
        // Additional friend object with id, name, phone, and email properties
        {
          id: 3,
          name: "Jane Smith",
          phone: "+1 345 678 9012",
          email: "jane.smith@example.com",
        },
        // Additional friend object with id, name, phone, and email properties
        {
          id: 4,
          name: "Egi Pebriyawan",
          phone: "+1 456 789 0123",
          email: "michael.johnson@example.com",
        },
      ],
    };
  },
};
</script>
