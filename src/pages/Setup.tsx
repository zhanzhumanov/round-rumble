import React, { useState } from 'react';
import { useTournament } from '../hooks/useTournament';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Swords, Users as UsersIcon, Check, Download, Upload, Zap, Trophy, User } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import type { Participant } from '../types/tournament';

import GlassCard from '../components/ui/GlassCard';
import SectionHeader from '../components/ui/SectionHeader';
import ParticipantItem from '../components/tournament/ParticipantItem';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Setup: React.FC = () => {
  const [tournamentName, setTournamentName] = useState('');
  const [currentName, setCurrentName] = useState('');
  const [currentDescription, setCurrentDescription] = useState('');
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { createTournament } = useTournament();
  const navigate = useNavigate();

  const addParticipant = () => {
    if (!currentName.trim()) return;

    if (editingId) {
      setParticipants(prev => prev.map(p => p.id === editingId ? { ...p, name: currentName.trim(), description: currentDescription.trim() } : p));
      setEditingId(null);
    } else {
      setParticipants(prev => [...prev, {
        id: uuidv4(),
        name: currentName.trim(),
        description: currentDescription.trim(),
        seed: prev.length + 1
      }]);
    }
    setCurrentName('');
    setCurrentDescription('');
  };

  const removeParticipant = (id: string) => {
    setParticipants(prev => prev.filter(p => p.id !== id));
  };

  const startEdit = (p: Participant) => {
    setEditingId(p.id);
    setCurrentName(p.name);
    setCurrentDescription(p.description || '');
    if (window.innerWidth < 768) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExport = () => {
    if (participants.length === 0) return;
    const data = JSON.stringify(participants, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `participants-${new Date().getTime()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (Array.isArray(json)) {
          const validParticipants = json.filter(p => p.name && typeof p.name === 'string');
          if (validParticipants.length > 0) {
            const newParticipants = validParticipants.map((p, i) => ({
              id: uuidv4(),
              name: p.name,
              description: p.description || '',
              seed: participants.length + i + 1
            }));
            setParticipants(prev => [...prev, ...newParticipants]);
          } else {
            alert("Файл не содержит корректных участников");
          }
        }
      } catch {
        alert("Ошибка при чтении файла. Убедитесь, что это корректный JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Сброс для возможности повторного выбора того же файла
  };

  const handleCreate = () => {
    if (participants.length < 2) {
      alert("Добавьте хотя бы 2-х участников!");
      return;
    }
    const newId = createTournament(tournamentName || "Новый турнир", participants);
    navigate(`/bracket/${newId}`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-8 animate-in fade-in slide-in-from-bottom-8 duration-700 px-4 md:px-0">
      <div className="flex flex-col items-center text-center gap-4 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest ring-1 ring-primary/20">
          <Zap className="h-3 w-3 fill-current" />
          Новое событие
        </div>
        <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase text-white leading-[0.85]">
          Создание турнира
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl font-medium tracking-tight opacity-80">
          Настройте список участников и начните битву
        </p>
      </div>

      {/* Grid-контейнер без items-start позволяет левой колонке двигаться вдоль правой */}
      <div className="grid md:grid-cols-5 gap-10">
        <div className="md:col-span-2 space-y-6 md:sticky md:top-24 self-start w-full">
          <div className="flex items-center px-2 text-white h-10">
            <SectionHeader
              icon={Trophy}
              title="Новый турнир"
            />
          </div>

          <GlassCard className="p-8">
            <div className="flex flex-col gap-8">
              <Input
                icon={Trophy}
                placeholder="Название турнира"
                value={tournamentName}
                onChange={(e) => setTournamentName(e.target.value)}
              />

              <Input
                icon={User}
                placeholder="Имя участника"
                value={currentName}
                onChange={(e) => setCurrentName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addParticipant()}
              />

              <Input
                placeholder="Об участнике"
                multiline={true}
                value={currentDescription}
                onChange={(e) => setCurrentDescription(e.target.value)}
              />

              <Button
                variant="secondary"
                size="lg"
                icon={editingId ? Check : UserPlus}
                label={editingId ? "Сохранить" : "Добавить"}
                onClick={addParticipant}
                hideLabelOnMobile={false}
                className="w-full"
              />

              <Button
                variant="primary"
                size="lg"
                icon={Swords}
                label="Начать битву"
                disabled={participants.length < 2}
                onClick={handleCreate}
                hideLabelOnMobile={false}
                className="w-full"
              />
            </div>
          </GlassCard>
        </div>

        <div className="md:col-span-3 space-y-6 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
            <SectionHeader
              icon={UsersIcon}
              title="Участники"
              count={participants.length}
            />
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <Button
                variant="ghost"
                size="sm"
                icon={Download}
                label="Экспорт"
                onClick={handleExport}
              />

              <label className="cursor-pointer">
                <input
                  type="file"
                  accept=".json"
                  className="hidden"
                  onChange={handleImport}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Upload}
                  label="Импорт"
                  className="pointer-events-none"
                />
              </label>
            </div>
          </div>

          <div className="grid gap-3">
            {participants.length === 0 ? (
              <div className="h-64 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-muted-foreground bg-white/[0.02]">
                <UsersIcon className="h-12 w-12 mb-2 opacity-20" />
                <p className="font-bold">Список пуст</p>
                <p className="text-xs">Добавьте хотя бы двух участников</p>
              </div>
            ) : (
              participants.map((p, index) => (
                <ParticipantItem
                  key={p.id}
                  participant={p}
                  index={index}
                  onEdit={startEdit}
                  onRemove={removeParticipant}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Setup;
