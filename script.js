let display=document.getElementById("display");
 function appendValue(value){
    display.value+=value;         //for displaying num and opertor
 }
 function clearDisplay(){
    display.value="";            // for clear display
}
function calculate(){
    try {
        display.value=eval(display.value); } // for calculation
        catch(error){
            display.value="Error";
        }
    }
