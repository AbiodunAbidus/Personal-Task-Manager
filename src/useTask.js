import {React, useState, useEffect, } from 'react';

export default function useTask() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
        setTasks(storedTasks);
    }, []);

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);
    
    const addTask = (task) => {
        setTasks([...tasks, task]);
    };

    const removeTask = (task) => {
        setTasks(tasks.filter(t => t !== task));
    };

    return { tasks, addTask, removeTask };
}