let correct = parseInt(prompt("Correct (a):"));
let partial = parseInt(prompt("Partial (b):"));
let wrong = parseInt(prompt("Wrong (c):"));

let finalScore = (3 * correct) + partial - (2 * wrong);
if (finalScore < 0) finalScore = 0;
if ((correct + partial + wrong) > 50) finalScore -= 10;

let resultStatus = (finalScore >= 60) ? "PASS" : "FAIL";
alert(finalScore + ", " + resultStatus);