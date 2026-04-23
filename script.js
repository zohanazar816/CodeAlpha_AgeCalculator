document.getElementById('calculateBtn').addEventListener('click', calculateAge);

function calculateAge() {
    // Get input values
    let day = parseInt(document.getElementById('day').value);
    let month = parseInt(document.getElementById('month').value);
    let year = parseInt(document.getElementById('year').value);
    
    const resultDiv = document.getElementById('result');
    
    // Input validation
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        resultDiv.innerHTML = "❌ Please enter all fields";
        return;
    }
    
    if (day < 1 || day > 31) {
        resultDiv.innerHTML = "❌ Day must be between 1-31";
        return;
    }
    
    if (month < 1 || month > 12) {
        resultDiv.innerHTML = "❌ Month must be between 1-12";
        return;
    }
    
    if (year < 1900 || year > new Date().getFullYear()) {
        resultDiv.innerHTML = `❌ Year must be between 1900-${new Date().getFullYear()}`;
        return;
    }
    
    // Create date of birth
    let birthDate = new Date(year, month - 1, day);
    let today = new Date();
    
    // Check if date is valid (e.g., Feb 30)
    if (birthDate.getDate() !== day || birthDate.getMonth() !== month - 1) {
        resultDiv.innerHTML = "❌ Invalid date. Please check day/month combination.";
        return;
    }
    
    // Check if birth date is in future
    if (birthDate > today) {
        resultDiv.innerHTML = "❌ Date of birth cannot be in the future!";
        return;
    }
    
    // Calculate age
    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonths = today.getMonth() - birthDate.getMonth();
    let ageDays = today.getDate() - birthDate.getDate();
    
    // Adjust for negative days
    if (ageDays < 0) {
        ageMonths--;
        let lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        ageDays += lastMonth.getDate();
    }
    
    // Adjust for negative months
    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }
    
    resultDiv.innerHTML = `🎉 Your age is: <br> <span style="font-size:1.5rem;">${ageYears} years, ${ageMonths} months, ${ageDays} days</span>`;
}