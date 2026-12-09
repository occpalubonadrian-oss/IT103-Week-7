
/*
 * IT103 - Programming 1
 * WEEK 7 - Functions I
 * Laboratory 7 - Function Practice
 * Name: Kent Adrian Palubon
 */

// 1. MATHEMATICAL FUNCTION
// Calculates the average of three numbers.

function computeAverage(a, b, c) {
    return Number(((a + b + c) / 3).toFixed(2));
}

// 2. STRING FUNCTION
// Formats the name as LAST NAME, First Name.

function formatName(firstName, lastName) {
    return `${lastName.toUpperCase()}, ${firstName}`;
}

// 3. ARRAY FUNCTION
// Counts the number of passing scores.

function countPassing(scores, passingMark = 75) {
    let count = 0;

    for (const score of scores) {
        if (score >= passingMark) {
            count++;
        }
    }

    return count;
}

// 4. ADDITIONAL FUNCTION
// Finds the highest number in an array.

function findHighest(numbers) {
    return Math.max(...numbers);
}

// 5. TEST CASES

console.log(computeAverage(88, 92, 79));
console.log(formatName("Kent Adrian", "Palubon"));
console.log(countPassing([88, 62, 95, 74, 81]));
console.log(findHighest([10, 25, 40, 15]));
