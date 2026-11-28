let numbers = [1, 2, 3, 4, 5, 1, 2, 6, 7, 8, 9, 0, 0];
let count = {}
let result = ''
for(let i=0;i<numbers.length ; i++){
  count[numbers[i]] = (count[numbers[i]] || 0) +1
}
for(let key in count){
  if(count[key] > 1){
    result += key
  }
}
console.log(result)
