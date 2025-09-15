const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Configuração do banco de dados
const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// GET /api/tasks - Listar todas as tarefas
router.get('/', (req, res) => {
    const query = 'SELECT * FROM tasks ORDER BY created_at DESC';
    
    db.all(query, [], (err, rows) => {
        if (err) {
            console.error('Erro ao buscar tarefas:', err);
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
        
        // Converter completed de 0/1 para boolean
        const tasks = rows.map(task => ({
            ...task,
            completed: Boolean(task.completed)
        }));
        
        res.json(tasks);
    });
});

// GET /api/tasks/:id - Buscar tarefa por ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM tasks WHERE id = ?';
    
    db.get(query, [id], (err, row) => {
        if (err) {
            console.error('Erro ao buscar tarefa:', err);
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
        
        if (!row) {
            return res.status(404).json({ error: 'Tarefa não encontrada' });
        }
        
        // Converter completed de 0/1 para boolean
        const task = {
            ...row,
            completed: Boolean(row.completed)
        };
        
        res.json(task);
    });
});

// POST /api/tasks - Criar nova tarefa
router.post('/', (req, res) => {
    const { title, description } = req.body;
    
    // Validação
    if (!title || title.trim() === '') {
        return res.status(400).json({ error: 'Título é obrigatório' });
    }
    
    const query = `
        INSERT INTO tasks (title, description, completed, created_at, updated_at)
        VALUES (?, ?, 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `;
    
    db.run(query, [title.trim(), description || ''], function(err) {
        if (err) {
            console.error('Erro ao criar tarefa:', err);
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
        
        // Buscar a tarefa criada
        const selectQuery = 'SELECT * FROM tasks WHERE id = ?';
        db.get(selectQuery, [this.lastID], (err, row) => {
            if (err) {
                console.error('Erro ao buscar tarefa criada:', err);
                return res.status(500).json({ error: 'Erro interno do servidor' });
            }
            
            const task = {
                ...row,
                completed: Boolean(row.completed)
            };
            
            res.status(201).json(task);
        });
    });
});

// PUT /api/tasks/:id - Atualizar tarefa
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    
    // Validação
    if (!title || title.trim() === '') {
        return res.status(400).json({ error: 'Título é obrigatório' });
    }
    
    const query = `
        UPDATE tasks 
        SET title = ?, description = ?, completed = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    `;
    
    const completedValue = completed ? 1 : 0;
    
    db.run(query, [title.trim(), description || '', completedValue, id], function(err) {
        if (err) {
            console.error('Erro ao atualizar tarefa:', err);
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Tarefa não encontrada' });
        }
        
        // Buscar a tarefa atualizada
        const selectQuery = 'SELECT * FROM tasks WHERE id = ?';
        db.get(selectQuery, [id], (err, row) => {
            if (err) {
                console.error('Erro ao buscar tarefa atualizada:', err);
                return res.status(500).json({ error: 'Erro interno do servidor' });
            }
            
            const task = {
                ...row,
                completed: Boolean(row.completed)
            };
            
            res.json(task);
        });
    });
});

// PATCH /api/tasks/:id/toggle - Alternar status de conclusão
router.patch('/:id/toggle', (req, res) => {
    const { id } = req.params;
    
    // Primeiro buscar o status atual
    const selectQuery = 'SELECT completed FROM tasks WHERE id = ?';
    db.get(selectQuery, [id], (err, row) => {
        if (err) {
            console.error('Erro ao buscar tarefa:', err);
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
        
        if (!row) {
            return res.status(404).json({ error: 'Tarefa não encontrada' });
        }
        
        // Alternar o status
        const newCompleted = row.completed ? 0 : 1;
        const updateQuery = `
            UPDATE tasks 
            SET completed = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `;
        
        db.run(updateQuery, [newCompleted, id], function(err) {
            if (err) {
                console.error('Erro ao atualizar tarefa:', err);
                return res.status(500).json({ error: 'Erro interno do servidor' });
            }
            
            // Buscar a tarefa atualizada
            const finalSelectQuery = 'SELECT * FROM tasks WHERE id = ?';
            db.get(finalSelectQuery, [id], (err, updatedRow) => {
                if (err) {
                    console.error('Erro ao buscar tarefa atualizada:', err);
                    return res.status(500).json({ error: 'Erro interno do servidor' });
                }
                
                const task = {
                    ...updatedRow,
                    completed: Boolean(updatedRow.completed)
                };
                
                res.json(task);
            });
        });
    });
});

// DELETE /api/tasks/:id - Excluir tarefa
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM tasks WHERE id = ?';
    
    db.run(query, [id], function(err) {
        if (err) {
            console.error('Erro ao excluir tarefa:', err);
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Tarefa não encontrada' });
        }
        
        res.json({ message: 'Tarefa excluída com sucesso' });
    });
});

module.exports = router;

