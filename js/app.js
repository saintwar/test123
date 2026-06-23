/**
 * TodoApp — 待办事项应用
 * 纯 Vanilla JS，使用 localStorage 持久化
 */
class TodoApp {
    constructor() {
        this.todos = [];
        this.filter = 'all'; // 'all' | 'active' | 'completed'
        this.storageKey = 'codebuddy-demo-todos';
        this.todos = this.loadFromStorage();
        this.init();
    }

    // ===== 初始化：绑定 DOM 和事件 =====
    init() {
        // 缓存 DOM 元素
        this.inputEl = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.listEl = document.getElementById('todoList');
        this.emptyEl = document.getElementById('emptyState');
        this.countEl = document.getElementById('todoCount');
        this.clearBtn = document.getElementById('clearBtn');
        this.filterBtns = document.querySelectorAll('.filter-btn');

        // 绑定事件
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.inputEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });
        this.clearBtn.addEventListener('click', () => this.clearCompleted());

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => this.setFilter(btn.dataset.filter));
        });

        // 首次渲染
        this.render();
    }

    // ===== 添加待办 =====
    addTodo() {
        const text = this.inputEl.value.trim();
        if (!text) return;

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.unshift(todo);
        this.saveToStorage();
        this.inputEl.value = '';
        this.render();
    }

    // ===== 切换完成状态 =====
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveToStorage();
            this.render();
        }
    }

    // ===== 删除待办 =====
    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveToStorage();
        this.render();
    }

    // ===== 清除已完成 =====
    clearCompleted() {
        const before = this.todos.length;
        this.todos = this.todos.filter(t => !t.completed);
        if (this.todos.length !== before) {
            this.saveToStorage();
            this.render();
        }
    }

    // ===== 切换筛选 =====
    setFilter(filter) {
        this.filter = filter;
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        this.render();
    }

    // ===== 获取筛选后的待办列表 =====
    getFilteredTodos() {
        switch (this.filter) {
            case 'active':
                return this.todos.filter(t => !t.completed);
            case 'completed':
                return this.todos.filter(t => t.completed);
            default:
                return this.todos;
        }
    }

    // ===== 渲染列表 + 更新计数 =====
    render() {
        const filtered = this.getFilteredTodos();

        // 清空列表
        this.listEl.innerHTML = '';

        // 空状态
        if (filtered.length === 0) {
            this.emptyEl.style.display = 'block';
        } else {
            this.emptyEl.style.display = 'none';
        }

        // 逐条创建 DOM
        filtered.forEach(todo => {
            const li = document.createElement('li');
            li.className = 'todo-item';

            // checkbox
            const checkbox = document.createElement('div');
            checkbox.className = 'todo-checkbox' + (todo.completed ? ' checked' : '');
            checkbox.setAttribute('role', 'checkbox');
            checkbox.setAttribute('aria-checked', todo.completed);
            checkbox.addEventListener('click', () => this.toggleTodo(todo.id));

            // 文字（使用 textContent 防 XSS）
            const span = document.createElement('span');
            span.className = 'todo-text' + (todo.completed ? ' completed' : '');
            span.textContent = todo.text; // textContent 自动转义

            // 删除按钮
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.setAttribute('aria-label', '删除');
            deleteBtn.textContent = '\u00d7';
            deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteBtn);
            this.listEl.appendChild(li);
        });

        // 更新计数
        const activeCount = this.todos.filter(t => !t.completed).length;
        this.countEl.textContent = `${activeCount} 项未完成`;

        // 清除按钮禁用态
        const hasCompleted = this.todos.some(t => t.completed);
        this.clearBtn.disabled = !hasCompleted;
    }

    // ===== XSS 转义工具方法 =====
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ===== 持久化：保存 =====
    saveToStorage() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
        } catch (e) {
            console.error('保存失败:', e);
        }
    }

    // ===== 持久化：加载 =====
    loadFromStorage() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('加载失败:', e);
            return [];
        }
    }
}

// ===== 全局实例化 =====
const app = new TodoApp();
