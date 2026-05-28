import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';

type SessionType = 'work' | 'break';

export default function Pomodoro() {
  const [sessionType, setSessionType] = useState<SessionType>('work');
  const [workDuration, setWorkDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // Switch session type
      if (soundEnabled) {
        playSound();
      }

      if (sessionType === 'work') {
        setSessionsCompleted(prev => prev + 1);
        setSessionType('break');
        setTimeLeft(breakDuration * 60);
      } else {
        setSessionType('work');
        setTimeLeft(workDuration * 60);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, sessionType, workDuration, breakDuration, soundEnabled]);

  const playSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSessionType('work');
    setTimeLeft(workDuration * 60);
  };

  const handleWorkDurationChange = (value: number) => {
    setWorkDuration(value);
    if (sessionType === 'work' && !isRunning) {
      setTimeLeft(value * 60);
    }
  };

  const handleBreakDurationChange = (value: number) => {
    setBreakDuration(value);
    if (sessionType === 'break' && !isRunning) {
      setTimeLeft(value * 60);
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Pomodoro</h1>
        <p className="text-muted-foreground mt-1">
          Técnica de gerenciamento de tempo para melhorar sua produtividade
        </p>
      </div>

      {/* Timer Display */}
      <Card className="p-8 text-center space-y-6">
        <div>
          <p className="text-lg font-bold text-muted-foreground mb-2">
            {sessionType === 'work' ? 'Tempo de Trabalho' : 'Tempo de Pausa'}
          </p>
          <div className="text-7xl font-bold text-primary font-mono">
            {formattedTime}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => setIsRunning(!isRunning)}
            className="gap-2"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5" />
                Pausar
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Iniciar
              </>
            )}
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reiniciar
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="gap-2"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-5 h-5" />
              </>
            ) : (
              <>
                <VolumeX className="w-5 h-5" />
              </>
            )}
          </Button>
        </div>

        {/* Sessions completed */}
        <div className="pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Sessões de trabalho completadas: <span className="font-bold text-primary">{sessionsCompleted}</span>
          </p>
        </div>
      </Card>

      {/* Settings */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Configurações</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label htmlFor="work-duration">
              Duração do Trabalho: {workDuration} min
            </Label>
            <Input
              id="work-duration"
              type="range"
              min="1"
              max="60"
              value={workDuration}
              onChange={(e) => handleWorkDurationChange(parseInt(e.target.value))}
              disabled={isRunning}
              className="cursor-pointer"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="break-duration">
              Duração da Pausa: {breakDuration} min
            </Label>
            <Input
              id="break-duration"
              type="range"
              min="1"
              max="30"
              value={breakDuration}
              onChange={(e) => handleBreakDurationChange(parseInt(e.target.value))}
              disabled={isRunning}
              className="cursor-pointer"
            />
          </div>
        </div>
      </Card>

      {/* Info */}
      <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <h3 className="font-bold text-foreground mb-2">Como funciona a Técnica Pomodoro?</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>1. Escolha uma tarefa para trabalhar</li>
          <li>2. Defina um timer para 25 minutos (1 Pomodoro)</li>
          <li>3. Trabalhe com foco total até o timer acabar</li>
          <li>4. Faça uma pausa de 5 minutos</li>
          <li>5. Repita o processo 4 vezes, depois faça uma pausa maior (15-30 min)</li>
        </ul>
      </Card>
    </div>
  );
}
