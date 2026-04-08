let nVal = parseInt(prompt("N Bataiye:"));
let seedVal = parseInt(prompt("Seed Bhi Batana Padega:"));

for (let i = 0; i < 3; i++) {
    if (nVal % 2 === 0) {
        nVal = (nVal / 2) + seedVal;
    } else {
        nVal = (nVal * 3) - seedVal;
    }
}

let isThreeDigit = (nVal >= 100 && nVal <= 999);
let middleDigit = Math.floor(nVal / 10) % 10;

if (isThreeDigit && middleDigit === seedVal) {
    alert("YES, " + nVal);
} else {
    alert("NO, " + nVal);
}