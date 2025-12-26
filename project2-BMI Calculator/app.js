 const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // prevent form from submitting

    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const results = document.querySelector('#results');

    if (isNaN(height) || height <= 0) {
        results.innerHTML = `Please enter a valid height ${height}`;
    } else if (isNaN(weight) || weight <= 0) {
        results.innerHTML = `Please enter a valid weight ${weight} `;
    } else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2); 
        // dividing by 10000 because height is in cm (convert to meters²)
         

       
        if (bmi < 18.6) {
            results.innerHTML = `<span>Underweight </span>`;
        } else if (bmi >= 18.6 && bmi <= 24.9) {
              results.innerHTML = `<span>Normalweight </span>`;
        } else {
              results.innerHTML = `<span>OverWeight </span>`;
        }
         results.innerHTML = `<span>${bmi}</span>`;
 
    }
});
