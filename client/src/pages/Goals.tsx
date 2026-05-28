import { useState } from 'react';
import { useGoal } from '@/contexts/GoalContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Plus, Trash2, Edit2, CheckCircle2 } from 'lucide-react';
import { getCategoryLabel } from '@/lib/helpers';

export default function Goals() {
  const { goals, addGoal, updateGoal, deleteGoal } = useGoal();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showCompleted, setShowCompleted] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetDate: new Date().toISOString().split('T')[0],
    progress: 0,
    category: 'academic' as 'academic' | 'personal' | 'skill',
    completed: false,
  });

  const filteredGoals = showCompleted
    ? goals.filter(g => g.completed)
    : goals.filter(g => !g.completed);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Por favor, insira um título para a meta');
      return;
    }

    if (editingId) {
      updateGoal(editingId, formData);
      setEditingId(null);
    } else {
      addGoal(formData);
    }

    setFormData({
      title: '',
      description: '',
      targetDate: new Date().toISOString().split('T')[0],
      progress: 0,
      category: 'academic',
      completed: false,
    });
    setIsDialogOpen(false);
  };

  const handleEdit = (id: string) => {
    const goal = goals.find(g => g.id === id);
    if (goal) {
      setFormData({
        title: goal.title,
        description: goal.description || '',
        targetDate: goal.targetDate.split('T')[0],
        progress: goal.progress,
        category: goal.category,
        completed: goal.completed,
      });
      setEditingId(id);
      setIsDialogOpen(true);
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingId(null);
    setFormData({
      title: '',
      description: '',
      targetDate: new Date().toISOString().split('T')[0],
      progress: 0,
      category: 'academic',
      completed: false,
    });
  };

  const handleToggleComplete = (id: string) => {
    const goal = goals.find(g => g.id === id);
    if (goal) {
      updateGoal(id, { completed: !goal.completed });
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Metas</h1>
          <p className="text-muted-foreground mt-1">
            Defina e acompanhe suas metas acadêmicas e pessoais
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={() => setEditingId(null)}>
              <Plus className="w-4 h-4" />
              Nova Meta
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingId ? 'Editar Meta' : 'Criar Nova Meta'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  placeholder="Ex: Melhorar nota em Matemática"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  placeholder="Descreva sua meta em detalhes..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="mt-1 resize-none"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Categoria</Label>
                  <Select value={formData.category} onValueChange={(value: any) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger id="category" className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="academic">Acadêmico</SelectItem>
                      <SelectItem value="personal">Pessoal</SelectItem>
                      <SelectItem value="skill">Habilidade</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="targetDate">Data Alvo</Label>
                  <Input
                    id="targetDate"
                    type="date"
                    value={formData.targetDate}
                    onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label>Progresso: {formData.progress}%</Label>
                <Slider
                  value={[formData.progress]}
                  onValueChange={(value) => setFormData({ ...formData, progress: value[0] })}
                  min={0}
                  max={100}
                  step={1}
                  className="mt-2"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  {editingId ? 'Atualizar' : 'Criar'} Meta
                </Button>
                <Button type="button" variant="outline" onClick={handleCloseDialog} className="flex-1">
                  Cancelar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        <Button
          variant={!showCompleted ? 'default' : 'outline'}
          onClick={() => setShowCompleted(false)}
        >
          Ativas
        </Button>
        <Button
          variant={showCompleted ? 'default' : 'outline'}
          onClick={() => setShowCompleted(true)}
        >
          Concluídas
        </Button>
      </div>

      {/* Goals Grid */}
      {filteredGoals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGoals.map((goal) => (
            <Card key={goal.id} className="p-6 hover:shadow-md transition-shadow">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className={`font-bold text-foreground text-lg ${goal.completed ? 'line-through text-muted-foreground' : ''}`}>
                      {goal.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {getCategoryLabel(goal.category)}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleToggleComplete(goal.id)}
                      className={`h-8 w-8 ${goal.completed ? 'text-green-600' : ''}`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(goal.id)}
                      className="h-8 w-8"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteGoal(goal.id)}
                      className="h-8 w-8 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Description */}
                {goal.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {goal.description}
                  </p>
                )}

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progresso</span>
                    <span className="font-bold text-primary">{goal.progress}%</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>

                {/* Target Date */}
                <p className="text-xs text-muted-foreground">
                  Até {new Date(goal.targetDate).toLocaleDateString('pt-BR')}
                </p>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Nenhuma meta encontrada</p>
          <p className="text-sm text-muted-foreground mt-1">
            {showCompleted
              ? 'Você ainda não completou nenhuma meta'
              : 'Crie uma nova meta para começar'}
          </p>
        </Card>
      )}
    </div>
  );
}
