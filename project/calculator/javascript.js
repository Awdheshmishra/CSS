let input='';
function getInput(x)
{
    input=input+x;
    document.getElementById('display').value=input;
}

function screenClear()
{
    input='';
    
    document.getElementById('display').value=input;
}

function resultShow(){

let result=eval(input);
input=result;
document.getElementById('display').value=input;
}


