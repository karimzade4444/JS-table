let container = document.querySelector(".container")
let tbody = document.querySelector(".tbody")
let newTask = document.querySelector(".newTask")
let backcreatmodal = document.querySelector(".backcreatmodal")

let data = [{
    id:1,
    name: "Musa",
    status:"Todo",
},
{
    id:2,
    name: "Muha",
    status:"In Progress",
},
{
    id:3,
    name: "Sud",
    status:"Complete",
}]



function render(p){
    tbody.innerHTML=""
    p.forEach(element => {
     let tr = document.createElement("tr")
     let id = document.createElement("td")
     id.textContent = element.id
     let name = document.createElement("td")
     name.textContent = element.name
     let status = document.createElement("td")   
     status.textContent = element.status;
     let action = document.createElement("td")
     let div = document.createElement("div")
     let editbtn = document.createElement("button")
     editbtn.textContent = "✍️"
     let deletebtn = document.createElement("button")
     deletebtn.textContent="🗑️"
     div.append(editbtn,deletebtn)
     action.append(div)
     tr.append(id,name,status,action)
     tbody.append(tr)
     deletebtn.onclick = () => {
      data = data.filter((item) => item.id !== element.id);
      render(data);
    };
    });
}
render(data)


newTask.onclick = () =>{
backcreatmodal.style.display = "block"
}




