// ==========================================
// KAYSAR: Task Management Logic
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    
    // Create task form handler
    const createTaskForm = document.getElementById('createTaskForm');
    if (createTaskForm) {
        createTaskForm.addEventListener('submit', createTask);
    }
});

// Load all tasks
async function loadTasks() {
    const status = document.getElementById('filterStatus')?.value || '';
    const priority = document.getElementById('filterPriority')?.value || '';
    
    let url = `${API_URL}/tasks?`;
    if (status) url += `status=${status}&`;
    if (priority) url += `priority=${priority}`;
    
    try {
        const response = await fetch(url, {
            headers: getHeaders()
        });
        
        if (response.ok) {
            const data = await response.json();
            displayTasks(data.data);
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
    }
}

// Create new task
async function createTask(e) {
    e.preventDefault();
    
    const taskData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        priority: document.getElementById('priority').value,
        category: document.getElementById('category').value,
        dueDate: document.getElementById('dueDate').value || undefined
    };
    
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(taskData)
        });
        
        if (response.ok) {
            showMessage('message', 'Task created successfully!', 'success');
            document.getElementById('createTaskForm').reset();
            loadTasks();
        } else {
            const data = await response.json();
            showMessage('message', data.message || 'Failed to create task', 'error');
        }
    } catch (error) {
        showMessage('message', 'Network error. Please try again.', 'error');
    }
}

// Display tasks
function displayTasks(tasks) {
    const tasksList = document.getElementById('tasksList');
    
    if (!tasks || tasks.length === 0) {
        tasksList.innerHTML = '<p style="text-align:center;color:#666;">No tasks found. Create your first task!</p>';
        return;
    }
    
    tasksList.innerHTML = tasks.map(task => `
        <div class="task-card">
            <div class="task-header">
                <h3 class="task-title">${task.title}</h3>
                <div class="task-badges">
                    <span class="badge badge-${task.priority}">${task.priority}</span>
                    <span class="badge badge-${task.status}">${task.status}</span>
                </div>
            </div>
            
            ${task.description ? `<p class="task-description">${task.description}</p>` : ''}
            
            <p style="color:#666;font-size:0.9rem;">
                Category: ${task.category} 
                ${task.dueDate ? `| Due: ${new Date(task.dueDate).toLocaleDateString()}` : ''}
            </p>
            
            <div class="task-actions">
                ${task.status !== 'completed' ? 
                    `<button class="btn btn-success" onclick="updateTaskStatus('${task._id}', 'completed')">Complete</button>` 
                    : ''}
                ${task.status === 'todo' ? 
                    `<button class="btn btn-primary" onclick="updateTaskStatus('${task._id}', 'in-progress')">Start</button>` 
                    : ''}
                <button class="btn btn-danger" onclick="deleteTask('${task._id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

// Update task status
async function updateTaskStatus(taskId, status) {
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify({ status })
        });
        
        if (response.ok) {
            loadTasks();
        }
    } catch (error) {
        console.error('Error updating task:', error);
    }
}

// Delete task
async function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        
        if (response.ok) {
            showMessage('message', 'Task deleted successfully!', 'success');
            loadTasks();
        }
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}

// Search tasks
async function searchTasks() {
    const query = document.getElementById('searchInput').value;
    
    if (!query) {
        loadTasks();
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/tasks/search?q=${query}`, {
            headers: getHeaders()
        });
        
        if (response.ok) {
            const data = await response.json();
            displayTasks(data.data);
        }
    } catch (error) {
        console.error('Error searching tasks:', error);
    }
}
