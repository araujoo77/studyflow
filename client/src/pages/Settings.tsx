import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Moon, Sun, RotateCcw, Github } from 'lucide-react';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  const handleClearData = () => {
    if (window.confirm('Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleExportData = () => {
    const data = {
      tasks: localStorage.getItem('studyflow_tasks'),
      goals: localStorage.getItem('studyflow_goals'),
      subjects: localStorage.getItem('studyflow_subjects'),
      exportedAt: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `studyflow-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
        <p className="text-muted-foreground mt-1">
          Personalize sua experiência no StudyFlow
        </p>
      </div>

      {/* Theme Settings */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Tema</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base font-medium">Modo Escuro</Label>
              <p className="text-sm text-muted-foreground mt-1">
                Alternar entre tema claro e escuro
              </p>
            </div>
            <Button
              variant="outline"
              onClick={toggleTheme}
              className="gap-2"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4" />
                  Escuro
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4" />
                  Claro
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Data Management */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Gerenciamento de Dados</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div>
              <Label className="text-base font-medium">Fazer Backup</Label>
              <p className="text-sm text-muted-foreground mt-1">
                Baixe um arquivo JSON com todos seus dados
              </p>
            </div>
            <Button
              variant="outline"
              onClick={handleExportData}
            >
              Fazer Backup
            </Button>
          </div>

          <div className="flex items-center justify-between pt-4">
            <div>
              <Label className="text-base font-medium text-destructive">Limpar Dados</Label>
              <p className="text-sm text-muted-foreground mt-1">
                Remova todos os seus dados do StudyFlow
              </p>
            </div>
            <Button
              variant="destructive"
              onClick={handleClearData}
              className="gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Limpar
            </Button>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Sobre</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">
              <strong>StudyFlow</strong> é uma plataforma web moderna de organização acadêmica e produtividade estudantil.
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">
              <strong>Versão:</strong> 1.0.0
            </p>
            <p className="text-sm text-muted-foreground mb-2">
              <strong>Stack:</strong> React + Vite + TypeScript + Tailwind CSS
            </p>
          </div>

          <div className="pt-4 border-t border-border">
            <Button
              variant="outline"
              className="gap-2 w-full"
              onClick={() => window.open('https://github.com', '_blank')}
            >
              <Github className="w-4 h-4" />
              Ver no GitHub
            </Button>
          </div>
        </div>
      </Card>

      {/* Info Box */}
      <Card className="p-6 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
        <h3 className="font-bold text-foreground mb-2">Dica de Privacidade</h3>
        <p className="text-sm text-muted-foreground">
          Todos os seus dados são armazenados localmente no seu navegador. Nenhuma informação é enviada para servidores externos.
        </p>
      </Card>
    </div>
  );
}
