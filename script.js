let Display = document.getElementById("Display")

function AddToDisplay (input) {
    Display.value += input;
}

function Clear() {
    Display.value = "";
}

function calculate() {
 try{   Display.value = eval(Display.value)
}
 catch(error) {
    Display.value = "Error"
 }
}