// Local Storage Keys
const STORAGE_KEYS = {
    TODOS: 'lifeDashboard_todos',
    LINKS: 'lifeDashboard_links',
    USERNAME: 'lifeDashboard_username',
    THEME: 'lifeDashboard_theme',
    TIMER_MINUTES: 'lifeDashboard_timerMinutes',
    TIMER_SECONDS: 'lifeDashboard_timerSeconds'
};

// State
let todos = [];
let links = [];
let username = '';
let timerInterval = null;
let timerSeconds = 0;
let timerRunning = false;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    initializeTheme();
    initializeGreeting();
    initializeTimer();
    initializeTodos();
    initializeLinks();
    updateDateTime();
    setInterval(updateDateTime, 1000);
});

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-icon');
    icon.textContent = theme === 'light' ? '🌙' : '☀️';
}

// Date and Time
function updateDateTime() {
    const now = new Date();
    
    // Time
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    document.getElementById('timeDisplay').textContent = `${hours}:${minutes}`;
    
    // Date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('dateDisplay').textContent = now.toLocaleDateString('en-US', options);
    
    // Greeting
    updateGreeting(now.getHours());
}

function updateGreeting(hour) {
    let greetingText = '';
    if (hour < 12) {
        greetingText = 'Good Morning';
    } else if (hour < 18) {
        greetingText = 'Good Afternoon';
    } else {
        greetingText = 'Good Evening';
    }
    
    const name = username || 'Friend';
    document.getElementById('greeting').textContent = `${greetingText}, ${name}!`;
}

// Greeting and Name Management
function initializeGreeting() {
    if (!username) {
        showNameModal();
    }
    
    document.getElementById('editNameBtn').addEventListener('click', showNameModal);
    document.getElementById('saveNameBtn').addEventListener('click', saveName);
    document.getElementById('nameInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') saveName();
    });
}

function showNameModal() {
    const modal = document.getElementById('nameModal');
    const input = document.getElementById('nameInput');
    input.value = username;
    modal.classList.add('active');
    input.focus();
}

function saveName() {
    const input = document.getElementById('nameInput');
    const name = input.value.trim();
    if (name) {
        username = name;
        localStorage.setItem(STORAGE_KEYS.USERNAME, username);
        updateGreeting(new Date().getHours());
        document.getElementById('nameModal').classList.remove('active');
    }
}

// Focus Timer
function initializeTimer() {
    const savedMinutes = localStorage.getItem(STORAGE_KEYS.TIMER_MINUTES) || 25;
    const savedSeconds = localStorage.getItem(STORAGE_KEYS.TIMER_SECONDS) || 0;
    document.getElementById('timerMinutes').value = savedMinutes;
    document.getElementById('timerSeconds').value = savedSeconds;
    timerSeconds = (parseInt(savedMinutes) * 60) + parseInt(savedSeconds);
    updateTimerDisplay();
    
    document.getElementById('startBtn').addEventListener('click', startTimer);
    document.getElementById('stopBtn').addEventListener('click', stopTimer);
    document.getElementById('resetBtn').addEventListener('click', resetTimer);
    document.getElementById('timerMinutes').addEventListener('change', updateTimerSettings);
    document.getElementById('timerSeconds').addEventListener('change', updateTimerSettings);
}

function updateTimerSettings() {
    const minutes = parseInt(document.getElementById('timerMinutes').value) || 0;
    let seconds = parseInt(document.getElementById('timerSeconds').value) || 0;
    
    // Validate seconds (0-59)
    if (seconds > 59) {
        seconds = 59;
        document.getElementById('timerSeconds').value = seconds;
    }
    if (seconds < 0) {
        seconds = 0;
        document.getElementById('timerSeconds').value = seconds;
    }
    
    localStorage.setItem(STORAGE_KEYS.TIMER_MINUTES, minutes);
    localStorage.setItem(STORAGE_KEYS.TIMER_SECONDS, seconds);
    
    if (!timerRunning) {
        timerSeconds = (minutes * 60) + seconds;
        updateTimerDisplay();
        removeTimerAnimation();
    }
}

function startTimer() {
    if (!timerRunning) {
        removeTimerAnimation();
        timerRunning = true;
        timerInterval = setInterval(() => {
            if (timerSeconds > 0) {
                timerSeconds--;
                updateTimerDisplay();
            } else {
                stopTimer();
                triggerTimerFinished();
            }
        }, 1000);
    }
}

function stopTimer() {
    timerRunning = false;
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetTimer() {
    stopTimer();
    const minutes = parseInt(document.getElementById('timerMinutes').value) || 0;
    const seconds = parseInt(document.getElementById('timerSeconds').value) || 0;
    timerSeconds = (minutes * 60) + seconds;
    updateTimerDisplay();
    removeTimerAnimation();
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    document.getElementById('timerDisplay').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function triggerTimerFinished() {
    const timerDisplay = document.getElementById('timerDisplay');
    timerDisplay.classList.add('finished');
    
    // Play notification sound (browser notification)
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Timer Finished!', {
            body: 'Time for a break!',
            icon: '⏰'
        });
    } else {
        alert('Timer finished! Time for a break!');
    }
    
    // Remove animation after 5 seconds
    setTimeout(() => {
        removeTimerAnimation();
    }, 5000);
}

function removeTimerAnimation() {
    const timerDisplay = document.getElementById('timerDisplay');
    timerDisplay.classList.remove('finished');
}

// To-Do List
function initializeTodos() {
    document.getElementById('addTodoBtn').addEventListener('click', addTodo);
    document.getElementById('todoInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });
    renderTodos();
}

function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    // Prevent duplicate tasks (Challenge 3)
    const isDuplicate = todos.some(todo => 
        todo.text.toLowerCase() === text.toLowerCase()
    );
    
    if (isDuplicate) {
        alert('This task already exists!');
        return;
    }
    
    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    todos.push(todo);
    saveTodos();
    renderTodos();
    input.value = '';
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    const newText = prompt('Edit task:', todo.text);
    if (newText && newText.trim()) {
        const trimmedText = newText.trim();
        
        // Prevent duplicate tasks when editing
        const isDuplicate = todos.some(t => 
            t.id !== id && t.text.toLowerCase() === trimmedText.toLowerCase()
        );
        
        if (isDuplicate) {
            alert('This task already exists!');
            return;
        }
        
        todo.text = trimmedText;
        saveTodos();
        renderTodos();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

function renderTodos() {
    const list = document.getElementById('todoList');
    list.innerHTML = '';
    
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <div class="todo-actions">
                <button class="todo-btn edit-btn">Edit</button>
                <button class="todo-btn delete-btn">Delete</button>
            </div>
        `;
        
        li.querySelector('.todo-checkbox').addEventListener('change', () => toggleTodo(todo.id));
        li.querySelector('.edit-btn').addEventListener('click', () => editTodo(todo.id));
        li.querySelector('.delete-btn').addEventListener('click', () => deleteTodo(todo.id));
        
        list.appendChild(li);
    });
}

function saveTodos() {
    localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
}

// Quick Links
function initializeLinks() {
    document.getElementById('addLinkBtn').addEventListener('click', addLink);
    renderLinks();
}

function addLink() {
    const nameInput = document.getElementById('linkName');
    const urlInput = document.getElementById('linkUrl');
    
    const name = nameInput.value.trim();
    const url = urlInput.value.trim();
    
    if (!name || !url) {
        alert('Please enter both name and URL');
        return;
    }
    
    // Basic URL validation
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        alert('URL must start with http:// or https://');
        return;
    }
    
    const link = {
        id: Date.now(),
        name: name,
        url: url
    };
    
    links.push(link);
    saveLinks();
    renderLinks();
    
    nameInput.value = '';
    urlInput.value = '';
}

function deleteLink(id) {
    links = links.filter(l => l.id !== id);
    saveLinks();
    renderLinks();
}

function renderLinks() {
    const grid = document.getElementById('linksGrid');
    grid.innerHTML = '';
    
    links.forEach(link => {
        const div = document.createElement('div');
        div.className = 'link-item';
        
        div.innerHTML = `
            <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(link.name)}
            </a>
            <button class="delete-link-btn">×</button>
        `;
        
        div.querySelector('.delete-link-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            deleteLink(link.id);
        });
        
        grid.appendChild(div);
    });
}

function saveLinks() {
    localStorage.setItem(STORAGE_KEYS.LINKS, JSON.stringify(links));
}

// Load from Storage
function loadFromStorage() {
    const savedTodos = localStorage.getItem(STORAGE_KEYS.TODOS);
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    }
    
    const savedLinks = localStorage.getItem(STORAGE_KEYS.LINKS);
    if (savedLinks) {
        links = JSON.parse(savedLinks);
    }
    
    const savedUsername = localStorage.getItem(STORAGE_KEYS.USERNAME);
    if (savedUsername) {
        username = savedUsername;
    }
}

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
