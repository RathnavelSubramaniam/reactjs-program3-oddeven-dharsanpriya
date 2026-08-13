// Arrow function to check odd or even
const isOddOrEven = (num) => {
    return num % 2 === 0 ? "Even" : "Odd";
};

// Function to display the result
function checkNumber() {
    const number = Number(document.getElementById("number").value);

    const result = isOddOrEven(number);
    document.getElementById("result").innerText = `The number is ${result}`;
}