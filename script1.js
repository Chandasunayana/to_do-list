//Contact Form Validation and Handling
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.successMessage = document.getElementById('successMessage');
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;

        // Clear previous errors
        this.clearError(field);

        switch(fieldName) {
            case 'name':
                if (!value) {
                    this.showError(field, 'Please enter your full name');
                    isValid = false;
                } else if (value.length < 2) {
                    this.showError(field, 'Name must be at least 2 characters');
                    isValid = false;
                }
                break;

            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) {
                    this.showError(field, 'Please enter your email address');
                    isValid = false;
                } else if (!emailRegex.test(value)) {
                    this.showError(field, 'Please enter a valid email address');
                    isValid = false;
                }
                break;

            case 'phone':
                if (value && !/^[\d\s\-\+\(\)]+$/.test(value)) {
                    this.showError(field, 'Please enter a valid phone number');
                    isValid = false;
                }
                break;

            case 'message':
                if (!value) {
                    this.showError(field, 'Please enter your message');
                    isValid = false;
                } else if (value.length < 10) {
                    this.showError(field, 'Message must be at least 10 characters');
                    isValid = false;
                }
                break;
        }

        return isValid;
    }

    showError(field, message) {
        const errorElement = document.getElementById(field.name + 'Error');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
        field.style.borderColor = '#e74c3c';
    }

    clearError(field) {
        const errorElement = document.getElementById(field.name + 'Error');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
        field.style.borderColor = '#e1e5e9';
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        let isFormValid = true;

        // Validate all fields
        const inputs = this.form.querySelectorAll('input[required], textarea[required]');
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Simulate form submission
            this.showSuccess();
            this.form.reset();
        }
    }

    showSuccess() {
        this.successMessage.style.display = 'block';
        setTimeout(() => {
            this.successMessage.style.display = 'none';
        }, 5000);
    }
}

// Dynamic To-Do List with DOM Manipulation
class TodoList {
    constructor() {
        this.todoInput = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addTodoBtn');
        this.todoList = document.getElementById('todoList');
        this.emptyState = document.getElementById('emptyState');
        this.todos = [];
        this.init();
    }

    init() {
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });
    }

    addTodo() {
        const text = this.todoInput.value.trim();
        if (!text) return;

        const todo = {
            id: Date.now(),
            text: text,
            completed: false
        };

        this.todos.push(todo);
        this.todoInput.value = '';
        this.renderTodos();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.renderTodos();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.renderTodos();
    }

    renderTodos() {
        // Clear current list
        this.todoList.innerHTML = '';

        if (this.todos.length === 0) {
            this.todoList.appendChild(this.emptyState);
            return;
        }

        this.todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <span class="todo-text">${todo.text}</span>
                <div class="todo-actions">
                    <button class="complete-btn" onclick="todoApp.toggleTodo(${todo.id})">
                        ${todo.completed ? 'Undo' : 'Complete'}
                    </button>
                    <button class="delete-btn" onclick="todoApp.deleteTodo(${todo.id})">
                        Delete
                    </button>
                </div>
            `;

            this.todoList.appendChild(li);
        });
    }
}

// Initialize applications when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize contact form
    const contactForm = new ContactForm();
    
    // Initialize todo app and make it globally accessible
    window.todoApp = new TodoList();

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});