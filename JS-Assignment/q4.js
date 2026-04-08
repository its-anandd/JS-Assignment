let b = parseFloat(prompt("Base Bataiye:"));
let d = parseFloat(prompt("Distance Bataiye:"));
let mLate = parseInt(prompt("minutesLate Bhi Bata Dijiye:"));
let sVal = parseInt(prompt("Ab Seed Bataiye:"));

let totalFare = b + (7 * d);
if (mLate > 15) totalFare += 20;
if (d > 10) totalFare += (0.10 * totalFare);

if (sVal % 2 !== 0) {
    totalFare -= sVal;
} else {
    totalFare += sVal;
}

let roundedFare = Math.ceil(totalFare / 5) * 5;
alert(roundedFare);