
// -----------------------
// Storage helpers
// -----------------------
const STORAGE_KEY = "quizQuestions";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function saveToStorage(qs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(qs));
}

// -----------------------
// Seed data (default)
// -----------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets",
    choiceD: "I don't know !",
    correct: "C",
  }
];

// Overwrite with saved questions if present
const saved = loadFromStorage();
if (saved) questions = saved;

// -----------------------
// DOM cache
// -----------------------
const listEl          = document.getElementById("questionList");
const addBtnEl        = document.getElementById("addBtn");
const modalEl         = document.getElementById("modal");

const inputTitle      = document.getElementById("questionTitle"); // NOTE: not "title"
const inputA          = document.getElementById("choiceA");
const inputB          = document.getElementById("choiceB");
const inputC          = document.getElementById("choiceC");
const inputD          = document.getElementById("choiceD");
const selectCorrect   = document.getElementById("correct");

const btnCancel       = document.getElementById("btnCancel");
const btnSave         = document.getElementById("btnSave");

// -----------------------
// State
// -----------------------
let editingIndex = null;

// -----------------------
// Render
// -----------------------
function renderQuestions() {
  listEl.innerHTML = "";

  questions.forEach((q, index) => {
    const row = document.createElement("div");
    // Add data-index to buttons and classes for delegation
    row.innerHTML = `
      <span class="question-title">${q.title}</span>
      <div class="actions">
        <button class="btn-edit"   data-index="${index}" title="Edit">✏️</button>
        <button class="btn-delete" data-index="${index}" title="Delete">🗑️</button>
      </div>
    `;
    listEl.appendChild(row);
  });
}

// -----------------------
// Modal helpers
// -----------------------
function openModal(question = null) {
  modalEl.classList.remove("hidden");

  if (question) {
    inputTitle.value    = question.title;
    inputA.value        = question.choiceA;
    inputB.value        = question.choiceB;
    inputC.value        = question.choiceC;
    inputD.value        = question.choiceD;
    selectCorrect.value = question.correct;
  } else {
    inputTitle.value    = "";
    inputA.value        = "";
    inputB.value        = "";
    inputC.value        = "";
    inputD.value        = "";
    selectCorrect.value = "A";
  }
}

function closeModal() {
  modalEl.classList.add("hidden");
}

// -----------------------
// Events (no globals)
// -----------------------

// Add
addBtnEl.addEventListener("click", () => {
  editingIndex = null;
  openModal();
});

// Save
btnSave.addEventListener("click", () => {
  const question = {
    title:  inputTitle.value.trim(),
    choiceA: inputA.value.trim(),
    choiceB: inputB.value.trim(),
    choiceC: inputC.value.trim(),
    choiceD: inputD.value.trim(),
    correct: selectCorrect.value
  };

  if (!question.title) {
    alert("Please enter a question title.");
    return;
  }

  if (editingIndex !== null) {
    questions[editingIndex] = question; // update
  } else {
    questions.push(question);            // add new
  }

  saveToStorage(questions);
  closeModal();
  renderQuestions();
});

// Cancel
btnCancel.addEventListener("click", closeModal);

// Edit/Delete using event delegation on the container
listEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const index = Number(btn.dataset.index);
  if (Number.isNaN(index)) return;

  if (btn.classList.contains("btn-edit")) {
    editingIndex = index;
    openModal(questions[index]);
  } else if (btn.classList.contains("btn-delete")) {
    questions.splice(index, 1);
    saveToStorage(questions);
    renderQuestions();
  }
});

// -----------------------
// Init
// -----------------------
renderQuestions();
