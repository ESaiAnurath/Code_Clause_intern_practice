function rateMovie(movieName, rating) {
    const ratingId = `${movieName.replace(/\s/g, '-')}-rating`;
    document.getElementById(ratingId).textContent = `You have given a "${rating}" rating for this movie.`;
  }
  function rateMovie(movieName, rating) {
    const ratingId = `${movieName.replace(/\s/g, '-')}-rating`;
    const ratingElement = document.getElementById(ratingId);
  
    // Set the rating message
    ratingElement.textContent = `You have given a "${rating}" rating for this movie.`;
  
    // Add animation effect
    ratingElement.style.opacity = '0'; // Reset opacity for replaying animation
    ratingElement.style.transform = 'translateY(10px)';
  
    // Trigger animation
    setTimeout(() => {
      ratingElement.style.opacity = '1';
      ratingElement.style.transform = 'translateY(0)';
    }, 100);
  }
  
  