<script>
  // Add an event listener to the form submission
  document.querySelector("form").addEventListener("submit", function (event) {
    // Prevent the default form submission behavior
    event.preventDefault();

    // Simulate a successful sign-up process (redirect to home page)
    window.location.href = "index.html"; // Change this to your home page file name or URL
  });
</script>
