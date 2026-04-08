let N3 = parseInt(prompt("N Bataiye:"));
let K3 = parseInt(prompt("K Bata Dete Zara:"));
let resultX = -1;

for (let x = 0; x <= 10000; x++) {
    let currentNum = N3 + x;
    let original = currentNum.toString();
    let reversed = original.split('').reverse().join('');
    
    if (original === reversed && currentNum % K3 === 0) {
        resultX = x;
        break;
    }
}
alert(resultX);