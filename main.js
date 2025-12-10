let todos = [];
let dragIdx = null;

const input = document.getElementById('todoInput');
const btn = document.getElementById('addBtn');
const list = document.getElementById('todoList');

function addTodo() {
    const txt = input.value.trim();
    if (!txt) return;
    todos.push({ id: Date.now(), text: txt, done: false });
    input.value = '';
    render();
}

function toggle(id) {
    const item = todos.find(x => x.id === id);
    if (item) {
        item.done = !item.done;
        render();
    }
}

function del(id) {
    todos = todos.filter(x => x.id !== id);
    render();
}

function render() {
    list.innerHTML = '';

    todos.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'todo-item' + (item.done ? ' completed' : '');
        li.draggable = true;
        li.dataset.index = index;

        const handle = document.createElement('span');
        handle.className = 'drag-handle';
        handle.textContent = '⋮⋮';

        const check = document.createElement('input');
        check.type = 'checkbox';
        check.className = 'checkbox';
        check.checked = item.done;  // ✅ use item.done
        check.onclick = () => toggle(item.id);

        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = item.text;

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.textContent = 'Delete';
        delBtn.onclick = () => del(item.id);

        li.ondragstart = e => { 
            dragIdx = index; 
            e.target.classList.add('dragging'); 
        };
        li.ondragend = e => e.target.classList.remove('dragging');
        li.ondragover = e => e.preventDefault();
        li.ondrop = e => {
            const dropIdx = +e.currentTarget.dataset.index;
            if (dragIdx !== dropIdx) {
                const [movedItem] = todos.splice(dragIdx, 1);
                todos.splice(dropIdx, 0, movedItem);
                render();
            }
        };

        li.appendChild(handle);
        li.appendChild(check);
        li.appendChild(span);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}

btn.addEventListener('click', addTodo);
input.addEventListener('keypress', e => {
    if (e.key === 'Enter') addTodo();
});

render();
