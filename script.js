function colorchanging()
{
    var text=document.getElementById("demo");
    text.style.color="blue";
    
}const list=["red","blue","orange","yellow","green","violet","pink"];
let index=1;

function multicolorchanging()
{
    alert("hi");
    confirm("demo");
    let text=document.getElementById("mytext");
    text.style.color=list[index];
    index=(index+1)%list.length;
}
function multicolorchanging()
{
    let text=document.getElementById("mytext2");
    text.style.color=list[index];
    index=(index+2)%list.length;
} 
function showTime() 
{
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
setInterval(function () 
{
	showTime();
}, 1000);