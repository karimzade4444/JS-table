let container = document.querySelector(".container");
let tbody = document.querySelector(".tbody");
let newTask = document.querySelector(".newTask");
let backcreatmodal = document.querySelector(".backcreatmodal");
let Cancel = document.querySelector(".Cancel");
let createForm = document.querySelector(".creatForm");
let backeditmodal = document.querySelector(".backeditmodal");
let Canceledit = document.querySelector(".Canceledit");
let editForm = document.querySelector(".editForm");
let search = document.querySelector(".search")

let data = [
  {
    id: 1,
    name: "Musa",
    status: "Todo",
  },
  {
    id: 2,
    name: "Muha",
    status: "In Progress",
  },
  {
    id: 3,
    name: "Sud",
    status: "Complete",
  },
];

function render(p) {
  tbody.innerHTML = "";
  p.forEach((element, ind) => {
    let tr = document.createElement("tr");
    let id = document.createElement("td");
    id.textContent = ind + 1;
    let name = document.createElement("td");
    name.textContent = element.name;
    let status = document.createElement("td");
    status.textContent = element.status;
    status.style.color = element.status == "Todo"?"gray":element.status =="In Progress"?"yellow":"green"
    let action = document.createElement("td");
    let div = document.createElement("div");
    let editbtn = document.createElement("button");
    editbtn.textContent = "✍️";
    let deletebtn = document.createElement("button");
    deletebtn.textContent = "🗑️";
    div.append(editbtn, deletebtn);
    action.append(div);
    tr.append(id, name, status, action);
    tbody.append(tr);
    deletebtn.onclick = () => {z
      data = data.filter((item) => item.id !== element.id);
      render(data);
    };
    editbtn.onclick = () => {
      backeditmodal.style.display = "block";
      editForm.id.value = element.id;
      editForm.name.value = element.name;
      editForm.status.value = element.status;
    };
    Canceledit.onclick = () => {
      backeditmodal.style.display = "none";
    };
  });
}
render(data);

newTask.onclick = () => {
  backcreatmodal.style.display = "block";
  Cancel.onclick = () => {
    backcreatmodal.style.display = "none";
  };
};

createForm.onsubmit = () => {
  event.preventDefault();
  data.push({
    id: Date.now(),
    ...Object.fromEntries(new FormData(createForm)),
  });
  backcreatmodal.style.display = "none";
  createForm.reset();
  render(data);
};

const handleEdit = () => {
  event.preventDefault();
  const updatedData = Object.fromEntries(new FormData(editForm));
  const newData = data.map((el) => (el.id == editForm.id.value ? { ...el, ...updatedData } : el));
  render(newData);
  backeditmodal.style.display="none"
};

editForm.onsubmit = ()=>{
    handleEdit();
};

search.oninput = () => {
  let searchdata = data.filter((el) => el.name.includes(search.value));
  return searchdata ? render(searchdata) : render(data);
};