// Tab switching functionality
document.getElementById('job-tab').addEventListener('click', () => {
    document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
    document.getElementById('job-portal').style.display = 'block';
    loadJobs();
});

document.getElementById('class-tab').addEventListener('click', () => {
    document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
    document.getElementById('classes').style.display = 'block';
    loadClasses();
});

document.getElementById('workspace-tab').addEventListener('click', () => {
    document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
    document.getElementById('workspace').style.display = 'block';
    loadTasks();
});

// Job Portal Events
document.getElementById('job-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('job-title').value;
    const desc = document.getElementById('job-desc').value;
    await fetch('http://localhost:8000/api/jobs/', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({title, desc})
    });
    document.getElementById('job-form').reset();
    loadJobs();
});

async function loadJobs() {
    const res = await fetch('http://localhost:8000/api/jobs/');
    const jobs = await res.json();
    const list = document.getElementById('job-list');
    list.innerHTML = jobs.map(job => `<li>${job.title}: ${job.desc}</li>`).join('');
}

// Classes Events
document.getElementById('class-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('class-name').value;
    const content = document.getElementById('class-content').value;
    await fetch('http://localhost:8000/api/classes/', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, content})
    });
    document.getElementById('class-form').reset();
    loadClasses();
});

async function loadClasses() {
    const res = await fetch('http://localhost:8000/api/classes/');
    const classes = await res.json();
    const list = document.getElementById('class-list');
    list.innerHTML = classes.map(cls => `<li>${cls.name}: ${cls.content}</li>`).join('');
}

// Workspace Events
document.getElementById('task-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('task-name').value;
    const desc = document.getElementById('task-desc').value;
    await fetch('http://localhost:8000/api/tasks/', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, desc})
    });
    document.getElementById('task-form').reset();
    loadTasks();
});

async function loadTasks() {
    const res = await fetch('http://localhost:8000/api/tasks/');
    const tasks = await res.json();
    const list = document.getElementById('task-list');
    list.innerHTML = tasks.map(task => `<li>${task.name}: ${task.desc}</li>`).join('');
}

// Initialize page - load jobs on page load
document.addEventListener('DOMContentLoaded', () => {
    loadJobs();
});