const list = document.getElementById("list");
const input = document.getElementById("inp");
const addBtn = document.getElementById("addBtn");

const yearSelect = document.getElementById("yearSelect");

let CURRENT_YEAR = null;

const monthSelect = document.getElementById("monthSelect");
const searchBtn = document.getElementById("searchBtn");

let CURRENT_MONTH = null;
let unsubscribe = null;


/* =========================
   ADD TASK
========================= */
addBtn.addEventListener("click", async () => {
  if (!CURRENT_YEAR || !CURRENT_MONTH) {
    alert("Please select year and month first");
    return;
  }


  const text = input.value.trim();
  if (text === "") return;

  await db
    .collection("years")
    .doc(CURRENT_YEAR)
    .collection("months")
    .doc(CURRENT_MONTH)
    .collection("tasks")

    .add({
      title: text,
      completed: false,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

  input.value = "";
});

/* =========================
   REAL-TIME LOAD TASKS
========================= */

searchBtn.addEventListener("click", () => {
  const year = yearSelect.value;
  const month = monthSelect.value;

  if (!year || !month) {
    alert("Please select year and month");
    return;
  }

  CURRENT_YEAR = year;
  CURRENT_MONTH = month;

  if (unsubscribe) unsubscribe();

  list.innerHTML = "";
  
  unsubscribe = db
    .collection("years")
    .doc(CURRENT_YEAR)
    .collection("months")
    .doc(CURRENT_MONTH)
    .collection("tasks")
    .orderBy("createdAt")
    .onSnapshot(snapshot => {
      list.innerHTML = "";
      snapshot.forEach(doc => {
        renderTask(doc.id, doc.data(), CURRENT_YEAR, CURRENT_MONTH);
      });
    });
});



/* =========================
   RENDER TASK
========================= */
function renderTask(id, data, year, month) {

  const template = document.getElementById("taskTemplate");
  const div = template.content.cloneNode(true).firstElementChild;

  if (data.completed) div.classList.add("completed");

  const checkbox = div.querySelector("input");
  checkbox.checked = data.completed;
  
  const span = div.querySelector(".txt");
  span.innerText = data.title;

  const delBtn = div.querySelector(".del");


  checkbox.addEventListener("change", () => {
    db.collection("years")
      .doc(year)
      .collection("months")
      .doc(month)
      .collection("tasks")
      .doc(id)
      .update({ completed: checkbox.checked });
  });

  delBtn.addEventListener("click", () => {
    alert("Deleting:");

    db.collection("years")
      .doc(year)
      .collection("months")
      .doc(month)
      .collection("tasks")
      .doc(id)
      .delete();
  });

  list.appendChild(div);
}