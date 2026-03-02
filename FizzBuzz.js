// TODO: Define constants for the form and the result display area
const form = document.getElementById('inputform');
const result = document.getElementById('result');
const numberInput = document.getElementById('numberinput');
// TODO: Add the first line of the event listener to handle form submission
form.addEventListener('submit', function(event) {
    // Prevent the form from refreshing the page
    event.preventDefault();
    let output = fizzBuzz(Number(numberInput.value));
    result.textContent = output;
});
// TODO: Get the number from of the form input
// TODO: Write FizzBuzz logic here
// If divisible by both 3 and 5, set the output to "FizzBuzz"
// If divisible by 3, set the output to "Fizz"
// If divisible by 5, set the output to "Buzz"
// Otherwise, set the output to the number itself
function fizzBuzz(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "FizzBuzz";
    } else if (num % 3 === 0) {
        return "Fizz";
    } else if (num % 5 === 0) {
        return "Buzz";
    } else {
        return String(num);
    }
}
// Display the result on the page
//result.textContent = output;
