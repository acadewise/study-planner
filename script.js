document.addEventListener('DOMContentLoaded', function() {
    const addTaskBtn = document.getElementById('add-task-btn');
    const modal = document.getElementById('add-task-modal');
    const modalClose = document.querySelector('.modal-close');
    const taskForm = document.querySelector('.task-form');
    const taskDoneBtns = document.querySelectorAll('.task-done');
    
    addTaskBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });
    
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Task added successfully!');
        modal.classList.remove('active');
        taskForm.reset();
    });
    
    taskDoneBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const taskItem = this.closest('.task-item');
            taskItem.style.opacity = '0.5';
            this.innerHTML = '<i class="fas fa-check"></i>';
            this.style.background = 'var(--success)';
            this.style.color = 'white';
            
            setTimeout(() => {
                taskItem.style.textDecoration = 'line-through';
            }, 300);
        });
    });
    
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
});
