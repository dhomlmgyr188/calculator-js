export function initCalculator() {
    const displayInput = document.getElementById("display-equal");
    const buttons = document.querySelectorAll(".btn-calc");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const value = button.value;

            if (value === "AC") {
                displayInput.value = "";
            }

            else if (value === "DEL") {
                displayInput.value = displayInput.value.slice(0, -1);
            }

            else if (value === "=") {
                displayInput.value = eval(
                    displayInput.value
                        .replace("×", "*")
                        .replace("÷", "/")
                );
            }

            else {
                displayInput.value += value;
            }
        })
    });
}