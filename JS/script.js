let todos = JSON.parse(localStorage.getItem('todos')) || []; // Muat dari localStorage

document.addEventListener('DOMContentLoaded', () => {
    renderTodos(); // Render tugas saat halaman dimuat
});

// Fungsi addTodo
function addTodo() {
    const todoInput = document.getElementById("todo-input");
    const todoDate = document.getElementById("todo-date");

    /// Validation
    if (todoInput.value === '' || todoDate.value === '') {
        alert("Please fill in both fields.");
    } else {
        /// Add todo item to the list (ntuk menyimpan ID dan status completed)
        todos.push({
            id: Date.now().toString(), // Tambahkan ID unik
            text: todoInput.value,
            date: todoDate.value,
            completed: false // Tambahkan status completed
        });
        todoInput.value = '';
        todoDate.value = '';

        saveTodos(); // Simpan ke localStorage
        renderTodos();
    }
}

/// Function to render todo items to the DOM (Diperbarui untuk styling dan fitur baru)
function renderTodos() {
    const todoList = document.getElementById('todo-list');
    const noTodosMessage = document.getElementById('no-todos-message'); // Ambil elemen pesan

    // Clear existing list
    todoList.innerHTML = ''; // Kosongkan dulu untuk diisi ulang

    if (todos.length === 0) {
        // Tampilkan pesan "No todos available" jika tidak ada tugas
        noTodosMessage.style.display = 'block';
        noTodosMessage.textContent = 'No todos available'; // Pastikan teksnya benar
        todoList.appendChild(noTodosMessage);
        return;
    } else {
        noTodosMessage.style.display = 'none'; // Sembunyikan jika ada tugas
    }

    // Render each todo item
    todos.forEach((todo) => {
        const li = document.createElement('li');
        // Tambahkan kelas Tailwind untuk styling item todo
        li.classList.add(
            'todo-item', 'flex', 'flex-col', 'md:flex-row', 'items-start', 'md:items-center',
            'justify-between', 'p-3', 'bg-white', 'rounded-md', 'shadow-sm',
            'border', 'border-gray-200', 'hover:border-pink-300'
        );
        if (todo.completed) {
            li.classList.add('bg-gray-50', 'line-through', 'text-gray-500', 'italic');
        }

        li.setAttribute('data-id', todo.id); // Set ID data
        li.setAttribute("data-date", todo.date);

        li.innerHTML = `
            <div class="flex-1 flex items-center w-full mb-2 md:mb-0">
                <input type="checkbox" class="form-checkbox h-5 w-5 text-pink-500 rounded border-pink-300 focus:ring-pink-400 mr-3" ${todo.completed ? 'checked' : ''} onchange="toggleComplete('${todo.id}')">
                <p class="text-lg flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}">${todo.text} 
                    <span class="text-sm ${todo.completed ? 'text-gray-400' : 'text-gray-600'} ml-2">(${todo.date})</span>
                </p>
            </div>
            <div class="flex gap-2 mt-2 md:mt-0">
                <button onclick="editTodo('${todo.id}')" class="text-pink-500 hover:text-pink-600 transition-colors p-1.5 rounded-full hover:bg-pink-50" title="Edit Todo">
                    <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteTodo('${todo.id}')" class="text-red-500 hover:text-red-600 transition-colors p-1.5 rounded-full hover:bg-red-50" title="Delete Todo">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

// TOGGLE COMPLETE (Fungsi baru)
function toggleComplete(id) {
    const todoIndex = todos.findIndex(todo => todo.id === id);
    if (todoIndex > -1) {
        todos[todoIndex].completed = !todos[todoIndex].completed;
        saveTodos();
        renderTodos();
    }
}

// EDIT TODO (Fungsi baru)
function editTodo(id) {
    const todoIndex = todos.findIndex(todo => todo.id === id);
    if (todoIndex > -1) {
        let newText = prompt("Edit your todo:", todos[todoIndex].text);
        if (newText !== null && newText.trim() !== "") {
            todos[todoIndex].text = newText.trim();
        }

        let newDate = prompt("Edit due date (YYYY-MM-DD):", todos[todoIndex].date);
        if (newDate !== null && newDate.trim() !== "") {
            todos[todoIndex].date = newDate.trim();
        }
        saveTodos();
        renderTodos();
    }
}

// DELETE TODO (Fungsi baru)
function deleteTodo(id) {
    if (confirm("Are you sure you want to delete this todo?")) {
        todos = todos.filter(todo => todo.id !== id);
        saveTodos();
        renderTodos();
    }
}

// CLEAR TODOS (fungsi yang sudah ada, diperbarui untuk localStorage dan kondisi "No todos available")
function clearTodos() {
    const list = document.getElementById("todo-list");
    if (confirm("Are you sure you want to clear all todos?")) {
        todos = []; // Kosongkan array todos
        saveTodos(); // Simpan array kosong ke localStorage
        renderTodos(); // Render ulang daftar tugas
    }
}

// FILTER TODOS (fungsi yang sudah ada, diperbarui)
function filterTodos() {
    const filterDate = document.getElementById("todo-date").value;
    const todoList = document.getElementById("todo-list");
    const items = todoList.querySelectorAll("li[data-id]"); // Ambil hanya item todo
    const noTodosMessage = document.getElementById('no-todos-message');

    if (!filterDate) {
        alert("Pilih tanggal dulu untuk filter!");
        return;
    }

    let visibleCount = 0;

    items.forEach(item => {
        const todoDate = item.getAttribute("data-date");

        if (todoDate === filterDate) {
            item.style.display = "flex";
            visibleCount++;
        } else {
            item.style.display = "none";
        }
    });

    if (visibleCount === 0) {
        noTodosMessage.textContent = "No todos found for this date.";
        noTodosMessage.style.display = 'block';
        if (!todoList.contains(noTodosMessage)) {
            todoList.appendChild(noTodosMessage);
        }
    } else {
        noTodosMessage.style.display = 'none';
    }
}

// RESET FILTER (fungsi yang sudah ada, diperbarui)
function resetFilter() {
    const todoList = document.getElementById("todo-list");
    const items = todoList.querySelectorAll("li[data-id]");
    const noTodosMessage = document.getElementById('no-todos-message');

    items.forEach(item => {
        item.style.display = "flex";
    });

    if (todos.length === 0) {
        noTodosMessage.textContent = "No todos available";
        noTodosMessage.style.display = "block";
        if (!todoList.contains(noTodosMessage)) {
            todoList.appendChild(noTodosMessage);
        }
    } else {
        noTodosMessage.style.display = "none";
    }
}

// Simpan tugas ke Local Storage (Fungsi baru)
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}