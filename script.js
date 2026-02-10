const addTaskBtn = document.getElementById('addTaskBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', function() {
  const taskText = taskInput.value;
  if (taskText.trim() !== "") {
    const li = document.createElement('li');
    li.textContent = taskText;

    // Add a complete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = 'Done';
    completeBtn.onclick = function() {
      li.style.textDecoration = 'line-through';
      li.style.color = '#888';
      completeBtn.disabled = true;
    };

    li.appendChild(completeBtn);
    taskList.appendChild(li);
    taskInput.value = "";
  }
});