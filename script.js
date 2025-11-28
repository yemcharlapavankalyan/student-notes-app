let notes = JSON.parse(localStorage.getItem("notes")) || [];

function save() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function displayNotes() {
    let list = document.getElementById("notesList");
    list.innerHTML = notes
        .map((n, i) => `
            <div>
                <span class="note-text">${n}</span>
                <span class="note-actions">
                    <button onclick="editNote(${i})">Edit</button>
                    <button onclick="deleteNote(${i})">Delete</button>
                </span>
            </div>
        `).join("");
}

function addNote() {
    let input = document.getElementById("noteInput").value;
    if (!input.trim()) return;

    notes.push(input);
    save();
    document.getElementById("noteInput").value = "";
    displayNotes();
}

function editNote(i) {
    let updated = prompt("Edit note:", notes[i]);
    if (updated !== null) {
        notes[i] = updated;
        save();
        displayNotes();
    }
}

function deleteNote(i) {
    notes.splice(i, 1);
    save();
    displayNotes();
}

displayNotes();