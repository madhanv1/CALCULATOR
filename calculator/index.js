let input=document.querySelector("input")
function addvalue(elementval){
    input.value+=elementval
}
function clearval(){
    input.value="";
}
function chara(){
   input.value=input.value.slice(0,length-1);
}
function eva(){
    input.value=eval(input.value)
}