        const inputField = document.getElementById('todo-input');
        const addButton = document.getElementById('add-btn');
        const listContainer = document.getElementById('todo-list');

        // 1. ADDING A TASK
        addButton.onclick = function() {
            const taskText = inputField.value;

            if (taskText === "") {
                alert("Please write something!");
                return;
            }

            // Create the list item string
            const li = document.createElement('li');
            li.innerHTML = `
                <span class="task-text">${taskText}</span>
                <div>
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </div>
            `;

            listContainer.appendChild(li);
            inputField.value = ""; // Reset input
        };

        // 2. THE EVENT DELEGATION PART
        // Instead of listening to buttons, we listen to the entire <ul>
        listContainer.onclick = function(event) {
            
            // event.target tells us exactly what element was clicked
            const clickedElement = event.target;

            // Check if the user clicked a "Delete" button
            if (clickedElement.classList.contains('delete-btn')) {
                const li = clickedElement.closest('li'); // Find the parent <li>
                li.remove(); // Remove it
            }

            // Check if the user clicked an "Edit" button
            if (clickedElement.classList.contains('edit-btn')) {
                const li = clickedElement.closest('li');
                const span = li.querySelector('.task-text'); // Find the text span
                
                const newText = prompt("Edit task:", span.innerText);
                if (newText !== null && newText.trim() !== "") {
                    span.innerText = newText;
                }
            }
        };
    