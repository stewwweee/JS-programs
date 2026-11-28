let str = "Hello World!";
let result = "";

for (let i = 0; i < str.length; i++) {
  let char = str[i];
  
  if (char === char.toUpperCase()) {
    result += char.toLowerCase();
  } else {
    result += char.toUpperCase();
  }
}

console.log(result); // "hELLO wORLD!"



// covert uppercase to lowercase and vice versa
let str = "Hello World!";
let upperLower = str.split('').map((char) => {
  if (char === char.toUpperCase()) {
    return char.toLowerCase();
  } else {
    return char.toUpperCase();
  }
}).join('');
console.log(upperLower); // Outputs: "hELLO wORLD!"
