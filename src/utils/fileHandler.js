const fs = require('fs');
const path = require('path');

const tasksFilePath = path.join(__dirname, '../../data/tasks.json');

const readTasks = () => {
  try {
    const data = fs.readFileSync(tasksFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading tasks file:', error);
    return [];
  }
};

const writeTasks = (tasks) => {
  try {
    fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing tasks file:', error);
    return false;
  }
};

module.exports = {
  readTasks,
  writeTasks,
};
