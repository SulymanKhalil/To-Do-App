// Selection of Elements
const inputField = document.querySelector("input");
const plusIcon = document.querySelector(".fa-plus");
const errorMessage = document.getElementById("error")
const errorCont = document.querySelector(".error-Cont")
const exclamatoryIcon = document.getElementById("exclamatorySign")

// Error Message
function showError(msg) {
    errorMessage.textContent = msg
    exclamatoryIcon.classList.add("fa-solid", "fa-circle-exclamation")
}

// Clear Error
function clearError() {
    errorMessage.textContent = "";
    exclamatoryIcon.classList.remove("fa-solid", "fa-circle-exclamation");
}

// Clear Error Call
inputField.addEventListener("input", () => {
    clearError()
})

// Add goal Listener
plusIcon.addEventListener("click", () => addGoal())
inputField.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addGoal()
    }
})

// Add Goal Function
function addGoal(text = inputField.value, completed = false) {
    // Error If Empty goal
    if (text.trim() === "") {
        showError("Please enter a task before adding!")
        setTimeout(() => {
            clearError()
        }, 3000)
        return;
    }

    // Code to run when Goal Added
    const ulTag = document.querySelector("ul");
    const liTag = document.createElement("li");
    liTag.dataset.completed = completed ? "true" : "false";
    const goalText = document.createElement("span")
    goalText.textContent = text;
    ulTag.appendChild(liTag)
    liTag.appendChild(goalText)
    inputField.value = ""

    // Delete Button Creations
    const deleteCont = document.createElement("div")
    const deleteText = document.createElement("p")
    deleteText.textContent = "Delete"
    deleteCont.appendChild(deleteText)
    const deleteIcon = document.createElement("i")
    deleteIcon.classList.add("fa-solid", "fa-trash")
    deleteCont.appendChild(deleteIcon)
    liTag.appendChild(deleteCont)

    // Delete Button Action
    deleteCont.addEventListener("click", () => {
        liTag.remove()
        saveGoals();
    })

    // Edit Button Creation
    const editCont = document.createElement("div")
    const editText = document.createElement("p")
    editText.textContent = "Edit"
    editCont.appendChild(editText)
    const editIcon = document.createElement("i")
    editIcon.classList.add("fa-solid", "fa-pen-to-square")
    editCont.appendChild(editIcon)
    liTag.appendChild(editCont)

    // Edit Button Actions
    editCont.addEventListener("click", () => {
        // Error if trying to edit completed Goal
        if (liTag.dataset.completed === "true") {
            showError("You can’t edit a task once it’s marked complete")
            setTimeout(() => {
                clearError();
            }, 3000)
            return;
        };

        // Code to run on edit click
        if (goalText.contentEditable === "true") {
            // Error if goal edited to empty 
            if (goalText.textContent.trim() === "") {
                showError("Oops! Looks like your task is blank")
                setTimeout(() => {
                    clearError()
                }, 3000)
                return;
            }

            // Edit Button text change and other actions
            goalText.contentEditable = false;
            editText.textContent = "Edit"
            editIcon.className = "fa-solid fa-pen-to-square"
            completeCont.style.pointerEvents = "auto";
            deleteCont.style.pointerEvents = "auto";

            saveGoals();

        } else {
            goalText.contentEditable = true;
            goalText.focus();

            // Cursor blink at the end
            const range = document.createRange();
            const selection = window.getSelection();
            range.selectNodeContents(goalText);
            range.collapse(false);
            selection.removeAllRanges();
            selection.addRange(range);

            // Edit Button text change and other actions
            editText.textContent = "Save";
            editIcon.className = "fa-solid fa-circle-check";
            completeCont.style.pointerEvents = "none";
            deleteCont.style.pointerEvents = "none"
        }

        // Error Clear Call
        goalText.addEventListener("input", () => {
            clearError();
        });

        // Add gaol on Enter button
        goalText.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                e.preventDefault()

                // Error if goal edited to empty 
                if (goalText.textContent.trim() === "") {
                    showError("Oops! Looks like your task is blank");
                    setTimeout(() => {
                        clearError();
                    }, 3000)
                    return;
                }

                // Edit Button text change and other actions
                goalText.contentEditable = false;
                editText.textContent = "Edit";
                editIcon.className = "fa-solid fa-pen-to-square"

                completeCont.style.pointerEvents = "auto";
                deleteCont.style.pointerEvents = "auto"

                saveGoals();
            }
        })
    })

    // Complete Button Creation
    const completeCont = document.createElement("div")
    const completeText = document.createElement("p")
    completeText.textContent = completed ? "Uncomplete" : "Complete";
    completeCont.appendChild(completeText)
    const completedIcon = document.createElement("i")
    completedIcon.classList.add("fa-solid", completed ? "fa-xmark" : "fa-check");
    completeCont.appendChild(completedIcon)
    liTag.appendChild(completeCont)

    // Complete Button Actions
    completeCont.addEventListener("click", () => {
        if (liTag.dataset.completed === "true") {
            goalText.style.textDecoration = "none";
            goalText.style.opacity = "1";
            liTag.dataset.completed = "false";
            completeText.textContent = "Complete"
            completedIcon.className = "fa-solid fa-check"
            editCont.style.pointerEvents = "auto";
            editCont.style.opacity = "1";
        } else {
            goalText.style.textDecoration = "line-through";
            goalText.style.opacity = "0.6";
            liTag.dataset.completed = "true"
            completeText.textContent = "Uncomplete"
            completedIcon.className = "fa-solid fa-xmark"
            editCont.style.pointerEvents = "none";
            editCont.style.opacity = "0.5";
        }

        saveGoals();
    })

    if (completed) {
        goalText.style.textDecoration = "line-through";
        goalText.style.opacity = "0.6";
        editCont.style.pointerEvents = "none";
        editCont.style.opacity = "0.5";
    }

    saveGoals()
}

// Local Storage
function saveGoals() {
    const goals = [];
    document.querySelectorAll("ul li").forEach(li => {
        const text = li.querySelector("span").textContent;
        const completed = li.dataset.completed === "true";
        goals.push({ text, completed });
    });
    localStorage.setItem("goals", JSON.stringify(goals))
}

function loadGoals() {
    const savedGoals = JSON.parse(localStorage.getItem("goals")) || [];
    savedGoals.forEach(goal => {
        addGoal(goal.text, goal.completed);
    });
    inputField.value = ""
}

document.addEventListener("DOMContentLoaded", loadGoals)