let str = "chris stewart quality";
let char = {};
let result = '';
let repeatCount = 0; // Track how many repeating characters we've found

for (let i = 0; i < str.length; i++) {
  let currentLetter = str[i];
  if (currentLetter === ' ') continue; // Optional: skip spaces

  char[currentLetter] = (char[currentLetter] || 0) + 1;

  if (char[currentLetter] === 2) {
    repeatCount++;
    
    if (repeatCount === 2) { // Stop on the 2nd repeating character
      result = currentLetter;
      break;
    }
  }
}

console.log(result); // 't'
