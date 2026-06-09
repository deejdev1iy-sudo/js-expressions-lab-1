//! Start by creating the variables for the data recorded
//! Create the variables for the Fahrenheit temperatures
const day1TempInF = 32;
const day3TempInF = 70;
const day5TempInF = 80;
const day7TempInF = 72;
const day9TempInF = 68;
const day11TempInF = 75;
const day13TempInF = 82;
const day15TempInF = 65;
const day17TempInF = 77;
const day19TempInF = 78;
const day21TempInF = 73;
const day23TempInF = 79;
const day25TempInF = 71;
const day27TempInF = 74;
const day29TempInF = 76;
//! Create an array to hold the Fahrenheit temperatures
const fahrenheitTemps = [
     day1TempInF,
     day3TempInF,
     day5TempInF,
     day7TempInF,
     day9TempInF,
     day11TempInF,
     day13TempInF,
     day15TempInF,
     day17TempInF,
     day19TempInF,
     day21TempInF,
     day23TempInF,
     day25TempInF,
     day27TempInF,
     day29TempInF
];
//! Now create the variables for the Celsius temperatures
const day2TempInC = 25;
const day4TempInC = 18;
const day6TempInC = 15;
const day8TempInC = 28;
const day10TempInC = 20;
const day12TempInC = 23;
const day14TempInC = 30;
const day16TempInC = 22;
const day18TempInC = 26;
const day20TempInC = 24;
const day22TempInC = 21;
const day24TempInC = 27;
const day26TempInC = 19;
const day28TempInC = 17;
const day30TempInC = 29;
//! Create an array to hold the Celsius temperatures
const celsiusTemps = [
    day2TempInC,
    day4TempInC,
    day6TempInC,
    day8TempInC,
    day10TempInC,
    day12TempInC,
    day14TempInC,
    day16TempInC,
    day18TempInC,
    day20TempInC,
    day22TempInC,
    day24TempInC,
    day26TempInC,
    day28TempInC,
    day30TempInC
];
//! Applied the conversion formulas to convert all temperatures to both Fahrenheit and Celsius
const fahrenheitTempsToCelsius = fahrenheitTemps.map(temp => (temp - 32) * 5 / 9);
const celsiusTempsToFahrenheit = celsiusTemps.map(temp => (temp * 9 / 5) + 32);

//! Calculated the total and average temperatures in both Fahrenheit and Celsius
const tot_temperature_in_fahrenheit = fahrenheitTemps.reduce((sum, temp) => sum + temp, 0)
    + celsiusTempsToFahrenheit.reduce((sum, temp) => sum + temp, 0);
const tot_temperature_in_celsius = celsiusTemps.reduce((sum, temp) => sum + temp, 0)
    + fahrenheitTempsToCelsius.reduce((sum, temp) => sum + temp, 0);

//! Calculated the average temperatures by dividing the total temperatures by the number of days (30)
const avg_temperature_in_fahrenheit = tot_temperature_in_fahrenheit / 30;
const avg_temperature_in_celsius = tot_temperature_in_celsius / 30;

//! Console.log the results
console.log("Total temps in Fahrenheit:", tot_temperature_in_fahrenheit);
console.log("Total temps in Celsius:", tot_temperature_in_celsius);
console.log("Average temp in Fahrenheit:", avg_temperature_in_fahrenheit);
console.log("Average temp in Celsius:", avg_temperature_in_celsius);

module.exports = {
    tot_temperature_in_fahrenheit,
    tot_temperature_in_celsius,
    avg_temperature_in_fahrenheit,
    avg_temperature_in_celsius
};