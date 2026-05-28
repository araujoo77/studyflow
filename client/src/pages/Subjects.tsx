import { useState } from 'react';
import { useSubject } from '@/contexts/SubjectContext';
import { useTask } from '@/contexts/TaskContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Trash2, Edit2 } from 'lucide-react';

const EMOJI_OPTIONS = ['📐', '📚', '🌍', '🔬', '📜', '💻', '🎨', '⚗️', '🏛️', '🎵'];
const COLOR_OPTIONS = ['#0066FF', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#EC4899', '#14B8A6', '#F97316'];

export default function Subjects() {
  const { subjects, addSubject, updateSubject, deleteSubject } = useSubject();
  const { getTasksBySubject } = useTask();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', color: '#0066FF', icon: '📚' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Por favor, insira um nome para a matéria');
      return;
    }

    if (editingId) {
      updateSubject(editingId, formData);
      setEditingId(null);
    } else {
      addSubject(formData);
    }

    setFormData({ name: '', color: '#0066FF', icon: '📚' });
    setIsDialogOpen(false);
  };

  const handleEdit = (id: string) => {
    const subject = subjects.find(s => s.id === id);
    if (subject) {
      setFormData({ name: subject.name, color: subject.color, icon: subject.icon });
      setEditingId(id);
      setIsDialogOpen(true);
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingId(null);
    setFormData({ name: '', color: '#0066FF', icon: '📚' });
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Matérias</h1>
          <p className="text-muted-foreground mt-1">
            Organize suas matérias e acompanhe tarefas por disciplina
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={() => setEditingId(null)}>
              <Plus className="w-4 h-4" />
              Nova Matéria
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle>
                {editingId ? 'Editar Matéria' : 'Criar Nova Matéria'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Nome da Matéria *</Label>
                <Input
                  id="name"
                  placeholder="Ex: Matemática"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Ícone</Label>
                <div className="grid grid-cols-5 gap-2 mt-2">
                  {EMOJI_OPTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setFormData({ ...formData, icon: emoji })}
                      className={`p-2 rounded-lg text-2xl transition-all ${
                        formData.icon === emoji
                          ? 'bg-primary text-primary-foreground ring-2 ring-primary'
                          : 'bg-secondary hover:bg-secondary/80'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label>Cor</Label>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {COLOR_OPTIONS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFormData({ ...formData, color })}
                      className={`p-3 rounded-lg transition-all ${
                        formData.color === color
                          ? 'ring-2 ring-offset-2 ring-foreground'
                          : ''
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  {editingId ? 'Atualizar' : 'Criar'} Matéria
                </Button>
                <Button type="button" variant="outline" onClick={handleCloseDialog} className="flex-1">
                  Cancelar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Subjects Grid */}
      {subjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => {
            const taskCount = getTasksBySubject(subject.id).length;
            return (
              <Card key={subject.id} className="p-6 hover:shadow-md transition-shadow">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="text-4xl">{subject.icon}</div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(subject.id)}
                        className="h-8 w-8"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteSubject(subject.id)}
                        className="h-8 w-8 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Name and color indicator */}
                  <div>
                    <h3 className="font-bold text-foreground text-lg">{subject.name}</h3>
                    <div
                      className="w-12 h-1 rounded-full mt-2"
                      style={{ backgroundColor: subject.color }}
                    />
                  </div>

                  {/* Task count */}
                  <div className="pt-2 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      {taskCount} {taskCount === 1 ? 'tarefa' : 'tarefas'}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Nenhuma matéria cadastrada</p>
          <p className="text-sm text-muted-foreground mt-1">
            Crie uma nova matéria para começar a organizar suas tarefas
          </p>
        </Card>
      )}
    </div>
  );
}
