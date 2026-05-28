import { Task } from '@/contexts/TaskContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash2, Edit2 } from 'lucide-react';
import { formatDate, getPriorityColor, getPriorityLabel, isOverdue } from '@/lib/helpers';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }: TaskCardProps) {
  const priorityColor = getPriorityColor(task.priority);
  const overdue = isOverdue(task.dueDate, task.completed);

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex gap-3">
        {/* Checkbox */}
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="mt-1"
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3
                className={cn(
                  'font-medium text-foreground break-words',
                  task.completed && 'line-through text-muted-foreground'
                )}
              >
                {task.title}
              </h3>
              {task.description && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {task.description}
                </p>
              )}
            </div>
          </div>

          {/* Meta information */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {/* Subject badge */}
            <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
              {task.subject}
            </span>

            {/* Priority badge */}
            <span
              className="text-xs px-2 py-1 rounded-full text-white"
              style={{ backgroundColor: priorityColor }}
            >
              {getPriorityLabel(task.priority)}
            </span>

            {/* Due date */}
            <span
              className={cn(
                'text-xs px-2 py-1 rounded-full',
                overdue
                  ? 'bg-red-100 text-red-700'
                  : 'bg-blue-100 text-blue-700'
              )}
            >
              {formatDate(task.dueDate)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(task)}
            className="h-8 w-8"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task.id)}
            className="h-8 w-8 text-destructive hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
