import { useTask } from '@/contexts/TaskContext';
import { useGoal } from '@/contexts/GoalContext';
import { useSubject } from '@/contexts/SubjectContext';
import StatCard from '@/components/StatCard';
import TaskCard from '@/components/TaskCard';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Link } from 'wouter';
import {
  CheckCircle2,
  Clock,
  Target,
  BookOpen,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { calculateCompletionPercentage, sortTasks } from '@/lib/helpers';
import { useState } from 'react';

export default function Dashboard() {
  const { tasks, toggleTaskCompletion, deleteTask, getPendingTasks, getCompletedTasks } = useTask();
  const { goals, getActiveGoals } = useGoal();
  const { subjects } = useSubject();

  const pendingTasks = getPendingTasks();
  const completedTasks = getCompletedTasks();
  const activeGoals = getActiveGoals();

  const totalTasks = tasks.length;
  const completionPercentage = calculateCompletionPercentage(completedTasks.length, totalTasks);
  const upcomingTasks = sortTasks(pendingTasks).slice(0, 5);

  const handleTaskToggle = (id: string) => {
    toggleTaskCompletion(id);
  };

  const handleTaskDelete = (id: string) => {
    deleteTask(id);
  };

  const handleTaskEdit = (task: any) => {
    // TODO: Implement edit modal
    console.log('Edit task:', task);
  };

  return (
    <div className="p-4 sm:p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Bem-vindo de volta! Aqui está seu resumo de produtividade.
          </p>
        </div>
        <Link href="/tasks">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Nova Tarefa
          </Button>
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Tarefas Totais"
          value={totalTasks}
          icon={CheckCircle2}
          color="#0066FF"
          description={`${completedTasks.length} concluídas`}
        />
        <StatCard
          title="Tarefas Pendentes"
          value={pendingTasks.length}
          icon={Clock}
          color="#F59E0B"
          description="Aguardando conclusão"
        />
        <StatCard
          title="Metas Ativas"
          value={activeGoals.length}
          icon={Target}
          color="#10B981"
          description="Em progresso"
        />
        <StatCard
          title="Matérias"
          value={subjects.length}
          icon={BookOpen}
          color="#8B5CF6"
          description="Cadastradas"
        />
      </div>

      {/* Progress Overview */}
      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-foreground mb-2">Progresso Geral</h2>
            <p className="text-sm text-muted-foreground">
              Você completou {completedTasks.length} de {totalTasks} tarefas
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Conclusão</span>
              <span className="text-sm font-bold text-primary">{completionPercentage}%</span>
            </div>
            <Progress value={completionPercentage} className="h-2" />
          </div>
        </div>
      </Card>

      {/* Upcoming Tasks */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">Próximas Tarefas</h2>
          <Link href="/tasks">
            <Button variant="ghost" className="gap-2">
              Ver Todas
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {upcomingTasks.length > 0 ? (
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={handleTaskToggle}
                onEdit={handleTaskEdit}
                onDelete={handleTaskDelete}
              />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <CheckCircle2 className="w-12 h-12 mx-auto text-muted-foreground mb-3 opacity-50" />
            <p className="text-muted-foreground">Nenhuma tarefa pendente!</p>
            <p className="text-sm text-muted-foreground mt-1">
              Você está em dia com suas tarefas.
            </p>
          </Card>
        )}
      </div>

      {/* Active Goals */}
      {activeGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-foreground">Metas Ativas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeGoals.slice(0, 4).map((goal) => (
              <Card key={goal.id} className="p-4">
                <div className="space-y-3">
                  <h3 className="font-medium text-foreground">{goal.title}</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progresso</span>
                      <span className="font-bold text-primary">{goal.progress}%</span>
                    </div>
                    <Progress value={goal.progress} className="h-2" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
