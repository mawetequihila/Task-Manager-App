import { useState, useEffect } from 'react'
import axios from 'axios'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Trash2, Edit, Plus, Check, X } from 'lucide-react'
import './App.css'

const API_BASE_URL = 'http://localhost:5000/api'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  })

  // Carregar tarefas ao inicializar
  useEffect(() => {
    fetchTasks()
  }, [])

  // Buscar todas as tarefas
  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE_URL}/tasks`)
      setTasks(response.data)
      setError('')
    } catch (err) {
      setError('Erro ao carregar tarefas')
      console.error('Erro ao buscar tarefas:', err)
    } finally {
      setLoading(false)
    }
  }

  // Criar nova tarefa
  const createTask = async (taskData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/tasks`, taskData)
      setTasks([response.data, ...tasks])
      setError('')
      return true
    } catch (err) {
      setError('Erro ao criar tarefa')
      console.error('Erro ao criar tarefa:', err)
      return false
    }
  }

  // Atualizar tarefa
  const updateTask = async (id, taskData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/tasks/${id}`, taskData)
      setTasks(tasks.map(task => task.id === id ? response.data : task))
      setError('')
      return true
    } catch (err) {
      setError('Erro ao atualizar tarefa')
      console.error('Erro ao atualizar tarefa:', err)
      return false
    }
  }

  // Alternar status de conclusão
  const toggleTaskCompletion = async (id) => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/tasks/${id}/toggle`)
      setTasks(tasks.map(task => task.id === id ? response.data : task))
      setError('')
    } catch (err) {
      setError('Erro ao atualizar status da tarefa')
      console.error('Erro ao alternar status:', err)
    }
  }

  // Excluir tarefa
  const deleteTask = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir esta tarefa?')) {
      return
    }

    try {
      await axios.delete(`${API_BASE_URL}/tasks/${id}`)
      setTasks(tasks.filter(task => task.id !== id))
      setError('')
    } catch (err) {
      setError('Erro ao excluir tarefa')
      console.error('Erro ao excluir tarefa:', err)
    }
  }

  // Manipular envio do formulário
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      setError('Título é obrigatório')
      return
    }

    let success = false
    if (editingTask) {
      success = await updateTask(editingTask.id, formData)
    } else {
      success = await createTask(formData)
    }

    if (success) {
      setFormData({ title: '', description: '' })
      setShowForm(false)
      setEditingTask(null)
    }
  }

  // Iniciar edição
  const startEdit = (task) => {
    setEditingTask(task)
    setFormData({
      title: task.title,
      description: task.description || ''
    })
    setShowForm(true)
  }

  // Cancelar edição/criação
  const cancelForm = () => {
    setFormData({ title: '', description: '' })
    setShowForm(false)
    setEditingTask(null)
    setError('')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando tarefas...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Sistema de Gerenciamento de Tarefas
          </h1>
          <p className="text-gray-600">
            Organize suas tarefas de forma simples e eficiente
          </p>
        </div>

        {/* Mensagem de erro */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Botão para adicionar nova tarefa */}
        {!showForm && (
          <div className="mb-6">
            <Button 
              onClick={() => setShowForm(true)}
              className="w-full sm:w-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nova Tarefa
            </Button>
          </div>
        )}

        {/* Formulário de criação/edição */}
        {showForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>
                {editingTask ? 'Editar Tarefa' : 'Nova Tarefa'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Título *
                  </label>
                  <Input
                    id="title"
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Digite o título da tarefa"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Descrição
                  </label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Digite uma descrição opcional"
                    rows={3}
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit">
                    <Check className="w-4 h-4 mr-2" />
                    {editingTask ? 'Atualizar' : 'Criar'}
                  </Button>
                  <Button type="button" variant="outline" onClick={cancelForm}>
                    <X className="w-4 h-4 mr-2" />
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Lista de tarefas */}
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Nenhuma tarefa encontrada
                </p>
                <p className="text-gray-400 mt-2">
                  Clique em "Nova Tarefa" para começar
                </p>
              </CardContent>
            </Card>
          ) : (
            tasks.map((task) => (
              <Card key={task.id} className={`transition-all ${task.completed ? 'opacity-75' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {task.title}
                        </h3>
                        <Badge variant={task.completed ? 'secondary' : 'default'}>
                          {task.completed ? 'Concluída' : 'Pendente'}
                        </Badge>
                      </div>
                      {task.description && (
                        <p className={`text-gray-600 mb-3 ${task.completed ? 'line-through' : ''}`}>
                          {task.description}
                        </p>
                      )}
                      <div className="text-sm text-gray-400">
                        Criada em: {new Date(task.created_at).toLocaleString('pt-BR')}
                        {task.updated_at !== task.created_at && (
                          <span className="ml-4">
                            Atualizada em: {new Date(task.updated_at).toLocaleString('pt-BR')}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        size="sm"
                        variant={task.completed ? "outline" : "default"}
                        onClick={() => toggleTaskCompletion(task.id)}
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => startEdit(task)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteTask(task.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Estatísticas */}
        {tasks.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Estatísticas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-blue-600">{tasks.length}</p>
                  <p className="text-gray-600">Total</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">
                    {tasks.filter(task => task.completed).length}
                  </p>
                  <p className="text-gray-600">Concluídas</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-600">
                    {tasks.filter(task => !task.completed).length}
                  </p>
                  <p className="text-gray-600">Pendentes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default App

