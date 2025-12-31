let inputb=document.querySelector("input");
let addbtn=document.querySelector("button");
let addl=document.querySelector("ul");
addbtn.addEventListener("click",function(){
    const value=inputb.value.trim();
if(value!=""){
let item=document.createElement("li");
item.innerText=inputb.value;
let Btn=document.createElement("button");
Btn.innerText="delete";
Btn.classList.add("delete");
item.appendChild(Btn);
addl.appendChild(item);
 inputb.value="";
}
else{
    addbtn.display=false;
}

});



addl.addEventListener("click",function(event){
    console.log(event.target.nodeName);
    if(event.target.nodeName==="BUTTON"){
        let del=event.target.parentElement;
        del.remove();
    }
});