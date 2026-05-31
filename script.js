const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
 
// task add krne k liyee ye function use kr rhe h 
function addTask() {
    if (inputBox.value==='') {
        alert("Please write something to continue");
    }else{
        let li= document.createElement("li");
        li.innerHTML=inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
    inputBox.value='';
    saveData();
}
// isme hum checked or unchecked krne k liyee ye function use kr rhe h
listContainer.addEventListener("click",function (e) {
    if (e.target.tagName==="LI") {
        e.target.classList.toggle("checked");
        saveData();
    }else if (e.target.tagName==="SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
},false);

// to save data locally
function saveData() {
    localStorage.setItem("data",listContainer.innerHTML);
}
// to show the data
function showTask() {
    listContainer.innerHTML=localStorage.getItem("data");
} 
showTask();