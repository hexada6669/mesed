var tasks = JSON.parse(localStorage.getItem('todo_tasks')) || [];
var currentFilter = 'all';

var taskInput = document.getElementById('taskInput');
var addBtn = document.getElementById('addBtn');
var taskList = document.getElementById('taskList');
var emptyState = document.getElementById('emptyState');
var footer = document.getElementById('footer');
var counter = document.getElementById('counter');
var clearBtn = document.getElementById('clearBtn');
var filterBtns = document.querySelectorAll('.filter-btn');
var dateDisplay = document.querySelector('.date-display');

function save() {
    localStorage.setItem('todo_tasks', JSON.stringify(tasks));
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function formatDate() {
    var days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    var months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
    var now = new Date();
    return days[now.getDay()] + ', ' + now.getDate() + ' ' + months[now.getMonth()];
}

function getFilteredTasks() {
    if (currentFilter === 'active') {
        return tasks.filter(function(t) { return !t.done; });
    }
    if (currentFilter === 'done') {
        return tasks.filter(function(t) { return t.done; });
    }
    return tasks;
}

function updateCounter() {
    var active = tasks.filter(function(t) { return !t.done; }).length;
    var total = tasks.length;
    if (total === 0) {
        counter.textContent = '';
    } else {
        counter.textContent = active + ' из ' + total + ' осталось';
    }
}

function render() {
    taskList.innerHTML = '';
    var filtered = getFilteredTasks();

    filtered.forEach(function(task) {
        var li = document.createElement('li');
        li.className = 'task-item' + (task.done ? ' done' : '');
        li.setAttribute('data-id', task.id);

        var cb = document.createElement('button');
        cb.className = 'checkbox';
        cb.textContent = task.done ? '✓' : '';
        cb.addEventListener('click', function() {
            toggleTask(task.id);
        });

        var span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        var del = document.createElement('button');
        del.className = 'delete-btn';
        del.textContent = '×';
        del.addEventListener('click', function() {
            removeTask(task.id, li);
        });

        li.appendChild(cb);
        li.appendChild(span);
        li.appendChild(del);
        taskList.appendChild(li);
    });

    var hasVisible = filtered.length > 0;
    emptyState.className = 'empty-state' + (hasVisible ? '' : ' visible');
    footer.className = 'footer' + (tasks.length > 0 ? ' visible' : '');
    updateCounter();
}

function addTask(text) {
    var trimmed = text.trim();
    if (!trimmed) return;

    tasks.push({
        id: generateId(),
        text: trimmed,
        done: false,
        created: Date.now()
    });

    save();
    render();
    taskInput.value = '';
    taskInput.focus();
}

function toggleTask(id) {
    var idx = tasks.findIndex(function(t) { return t.id === id; });
    if (idx === -1) return;
    tasks[idx].done = !tasks[idx].done;
    save();
    render();
}

function removeTask(id, element) {
    element.classList.add('removing');
    setTimeout(function() {
        tasks = tasks.filter(function(t) { return t.id !== id; });
        save();
        render();
    }, 250);
}

function clearAll() {
    if (tasks.length === 0) return;
    tasks = [];
    save();
    render();
}

function setFilter(filter) {
    currentFilter = filter;
    filterBtns.forEach(function(btn) {
        if (btn.getAttribute('data-filter') === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    render();
}

addBtn.addEventListener('click', function() {
    addTask(taskInput.value);
});

taskInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        addTask(taskInput.value);
    }
});

clearBtn.addEventListener('click', clearAll);

filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        setFilter(btn.getAttribute('data-filter'));
    });
});

dateDisplay.textContent = formatDate();
render();
