// Drag-and-Drop Logic
document.querySelectorAll('.draggable').forEach(item => {
    item.addEventListener('dragstart', dragStart);
});

const dropZone = document.querySelector('.drop-zone');
dropZone.addEventListener('dragover', dragOver);
dropZone.addEventListener('drop', drop);

function dragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.id);
}

function dragOver(e) {
    e.preventDefault();
    dropZone.style.borderColor = '#4CAF50';
}

function drop(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData('text');
    const draggableElement = document.getElementById(id);
    dropZone.appendChild(draggableElement);
    dropZone.style.borderColor = '#555';
    alert('Section Added!');
}

// Animations
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.animate-fade');
    elements.forEach(el => {
        el.style.opacity = 1;
    });
});

// Add Skill Button
document.getElementById('add-skill-btn').addEventListener('click', () => {
    const skillInput = document.getElementById('skill-input');
    if (skillInput.value.trim() !== '') {
        const newSkill = document.createElement('div');
        newSkill.textContent = skillInput.value.trim();
        newSkill.className = 'draggable';
        newSkill.setAttribute('draggable', 'true');
        newSkill.id = `skill-${Date.now()}`;
        document.getElementById('skills-container').appendChild(newSkill);

        // Attach drag events to the new skill
        newSkill.addEventListener('dragstart', dragStart);
        skillInput.value = '';
    }
});

// Add Experience Button
document.getElementById('add-experience-btn').addEventListener('click', () => {
    const experienceInput = document.getElementById('experience-input');
    if (experienceInput.value.trim() !== '') {
        const newExperience = document.createElement('div');
        newExperience.textContent = experienceInput.value.trim();
        newExperience.className = 'draggable';
        newExperience.setAttribute('draggable', 'true');
        newExperience.id = `experience-${Date.now()}`;
        document.getElementById('experience-container').appendChild(newExperience);

        // Attach drag events to the new experience
        newExperience.addEventListener('dragstart', dragStart);
        experienceInput.value = '';
    }
});
