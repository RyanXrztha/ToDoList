const list = document.getElementById("list");
const input = document.getElementById("inputTask");
const addButton = document.getElementById("addButton");

const yearSelect = document.getElementById("yearSelect");

let selectedYear = null;

const monthSelect = document.getElementById("monthSelect");
const searchButton = document.getElementById("searchButton");

let selectedMonth = null;
let unsubscribe = null;


addButton.addEventListener("click", () => {
  if (!selectedYear || !selectedMonth) {
    alert("Please select year and month first");
    return;
  }

  const text = input.value.trim();
  if (text === "") return;

  db.collection("years").doc(selectedYear).collection("months").doc(selectedMonth).collection("tasks")
    .add({
      title: text,
      completed: false,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  input.value = "";
});



searchButton.addEventListener("click", () => {
  selectedYear = yearSelect.value;
  selectedMonth = monthSelect.value;

  if (!selectedYear || !selectedMonth) {
    alert("Please select year and month");
    return;
  }


  if (unsubscribe) unsubscribe();

  list.innerHTML = "";
  
  unsubscribe = db.collection("years").doc(selectedYear).collection("months").doc(selectedMonth).collection("tasks")
                  .orderBy("createdAt").onSnapshot(snapshot => {
                    list.innerHTML = "";
                    snapshot.forEach(doc => {
                    renderTask(doc.id, doc.data(), selectedYear, selectedMonth);
                    });
                  });
});



function renderTask(id, data, year, month) {

  const template = document.getElementById("bluePrint");
  const div = template.content.cloneNode(true).firstElementChild;

  const checkbox = div.querySelector("input");
  checkbox.checked = data.completed;
  
  const span = div.querySelector("span");
  span.innerText = data.title;
  
  if (data.completed) div.classList.add("completed");

  const deleteButton = div.querySelector("button");


  checkbox.addEventListener("change", () => {
    db.collection("years").doc(year).collection("months").doc(month).collection("tasks").doc(id)
      .update({ completed: checkbox.checked });
  });

  deleteButton.addEventListener("click", () => {
    alert("Deleting:");

    db.collection("years").doc(year).collection("months").doc(month).collection("tasks").doc(id).delete();});

  list.appendChild(div);
}