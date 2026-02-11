<!-- Template section: Defines the HTML structure of the component -->
<template>
  <!-- Section element containing the friends list -->
  <section>
    <FriendContact></FriendContact>
    <FriendContact></FriendContact>
    <FriendContact></FriendContact>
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
          email: "egi.pebriyawan@example.com",
        },
      ],
    };
  },
};
</script>
