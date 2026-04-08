Approach and Complexity

Q1: Digit Gatekeeper
Approach: Iterated through range (L, R). For each number, checked divisibility by K, ensured no '0' digit exists, and verified if the sum of digits is prime.
Complexity: $O((R-L) \times \log_{10}(R))$, where $\log_{10}(R)$ represents the number of digits.

Q2: Roll-Seed Lock
Approach: Applied transformation logic exactly 3 times using a for-loop. Checked range and middle digit using modulo/division.
Complexity: $O(1)$ since the loop runs a constant number of times.

Q3: Mirror Corridor
Approach: Linear search for X from 0 to 10000. For each X, checked if (N+X) is a palindrome and divisible by K.
Complexity: $O(10000 \times \text{digits})$, which is effectively $O(1)$ relative to the input size N.

Q4: Fare Calculator
Approach: Step-by-step arithmetic based on conditions provided. Used Math.ceil for rounding up to the nearest multiple of 5.
Complexity: $O(1)$.

Q5: Skipping Numbers
Approach: Used a while-loop to increment 'm' and add to the sum if 'm' is not divisible by (seed+2), until the sum reaches N.
Complexity: $O(m)$, where m is the result.

Q6: Contest Score Judge
Approach: Calculated score using the given formula, applied negative score floor and participation penalty.
Complexity: $O(1)$.