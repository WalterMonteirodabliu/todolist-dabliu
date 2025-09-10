document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addButton = document.getElementById('add-button');
    const taskList = document.getElementById('task-list');

    // Carregar tarefas do Local Storage
    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => {
            addTaskToDOM(task.text, task.completed);
        });
    }

    // Salvar tarefas no Local Storage
    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('#task-list li').forEach(item => {
            tasks.push({
                text: item.firstChild.textContent,
                completed: item.classList.contains('completed')
            });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Criar um novo item de tarefa e adicionar ao DOM
    function addTaskToDOM(taskText, isCompleted = false) {
        if (taskText.trim() === "") {
            alert("Por favor, digite uma tarefa!");
            return;
        }

        const li = document.createElement('li');
        li.textContent = taskText;

        if (isCompleted) {
            li.classList.add('completed');
        }

        const deleteButton = document.createElement('button');
        deleteButton.textContent = '✖';
        deleteButton.classList.add('delete-button');

        li.appendChild(deleteButton);
        taskList.appendChild(li);

        taskInput.value = '';
    }

    // Adicionar tarefa ao clique do botão
    addButton.addEventListener('click', () => {
        addTaskToDOM(taskInput.value);
        saveTasks();
    });

    // Adicionar tarefa ao pressionar 'Enter'
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTaskToDOM(taskInput.value);
            saveTasks();
        }
    });

    // Manipular cliques na lista (concluir ou deletar)
    taskList.addEventListener('click', (e) => {
        const target = e.target;
        const listItem = target.closest('li');

        if (!listItem) {
            return;
        }

        // Deletar tarefa
        if (target.classList.contains('delete-button')) {
            listItem.remove();
            saveTasks();
        } 
        // Marcar como concluída
        else {
            listItem.classList.toggle('completed');
            saveTasks();
        }
    });

    // Carregar as tarefas ao iniciar a página
    loadTasks();
});