const addBtn = document.getElementById('add-btn');
const hwInput = document.getElementById('hw-input');
const priorityInput = document.getElementById('priority-input');
const hwList = document.getElementById('hw-list');
const completedSpan = document.getElementById('completed-count');

let completedTotal = 0;

addBtn.addEventListener('click', () => {
    const taskText = hwInput.value;
    const priority = priorityInput.value;

    if (taskText === '') {
        alert("Please type a quest name!");
        return;
    }

    // Create the list item (li)
    const li = document.createElement('li');
    li.classList.add('hw-item');
    
    // Add priority class for styling
    if (priority === 'High') li.classList.add('high');
    if (priority === 'Low') li.classList.add('low');

    li.innerHTML = `
        <div class="task-info">
            <strong>[${priority}]</strong> ${taskText}
        </div>
        <div class="actions">
            <button class="done-btn">✅</button>
            <button class="delete-btn">🗑️</button>
        </div>
    `;

    // Done Button Logic
    li.querySelector('.done-btn').addEventListener('click', () => {
        if (!li.classList.contains('completed')) {
            li.classList.add('completed');
            completedTotal++;
            completedSpan.textContent = completedTotal;
        }
    });

    // Delete Button Logic
    li.querySelector('.delete-btn').addEventListener('click', () => {
        if (li.classList.contains('completed')) {
            completedTotal--;
            completedSpan.textContent = completedTotal;
        }
        li.remove();
    });

    // Add to the list and clear input
    hwList.appendChild(li);
    hwInput.value = '';
});