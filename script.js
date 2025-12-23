document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("display");
  const buttons = document.querySelectorAll(".btn-calc");

  let input = "";

  const isOperator = val => "+-*/".includes(val);

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.val;

      // CLEAR
      if (val === "AC") {
        input = "";
        display.value = "0";
        return;
      }

      // EQUALS
      if (val === "=") {
        try {
          input = eval(input).toString();
          display.value = input;
        } catch {
          input = "";
          display.value = "Error";
        }
        return;
      }

      // PREVENT DOUBLE OPERATORS
      if (isOperator(val) && isOperator(input.slice(-1))) return;

      // ADD VALUE
      input += val;
      display.value = input;
    });
  });
});
