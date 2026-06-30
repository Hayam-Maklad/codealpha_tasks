
function calcu(){

    var x = Number(document.getElementById("num1").value);
    var y = Number(document.getElementById("num2").value);

    var s = document.getElementById("sympols").value;

    var result;

    if(s=="+"){

        result=x+y;

    }
    else if(s=="-"){

        result=x-y;

    }
    else if(s=="*"){
        result=x*y;
    }

    else if(s=="/"){
        if(y==0){
            result="Can't divide by zero";
                  }
        else{
            result=x/y;
}
    }
    document.getElementById("result").innerHTML="Result : "+result;
}



function clear(){

    document.getElementById("num1").value="";

    document.getElementById("num2").value="";

    document.getElementById("sympols").value="+";

    document.getElementById("result").innerHTML="Result :";

}
document.getElementById("num1").addEventListener("input", calcu);
document.getElementById("num2").addEventListener("input", calcu);
document.getElementById("sympols").addEventListener("change", calcu);
document.addEventListener("keydown", function (e) {

    if (e.key === "Delete") {
        clear();
    }
    if (e.key === "+") {
      document.getElementById("sympols").value = "+";
        calcu();
    }
    if (e.key === "*") {
      document.getElementById("sympols").value = "*";
        calcu();
    }
    if (e.key === "-") {
      document.getElementById("sympols").value = "-";
        calcu();
    }
    if (e.key === "/") {
      document.getElementById("sympols").value = "/";
        calcu();
    }

});
