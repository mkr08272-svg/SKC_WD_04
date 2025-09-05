
const task = document.querySelector(".container")
const tasklist = document.querySelector(".footer")

function add(){
    if (task.value===''){
        alert("enter any task")
    }
    else{
        let list = document.createElement("list")
        list.innerHTML= task.value;
        tasklist.appendChild(list); 
    }
  task.value='';
}

