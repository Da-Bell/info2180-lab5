// world.js

document.addEventListener('DOMContentLoaded', () => {
  const lookupButton = document.getElementById('lookup');
  const countryInput = document.getElementById('country');
  const resultDiv = document.getElementById('result');

  lookupButton.addEventListener('click', () => {
    const country = countryInput.value.trim();
    if (!country) {
      resultDiv.innerHTML = '<p>Please enter a country name.</p>';
      return;
    }

    // Clear previous results
    resultDiv.innerHTML = '<p>Loading...</p>';

    // Prepare the request to the PHP file (assuming it is named search.php)
    // Using fetch with POST method to send the country name
    fetch('search.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `country=${encodeURIComponent(country)}`,
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`Server error: ${response.statusText}`);
        }
        return response.text(); // assuming PHP returns HTML or plain text
      })
      .then(data => {
        // Display the returned data inside the result div
        resultDiv.innerHTML = data;
      })
      .catch(error => {
        resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
      });
  });
});
