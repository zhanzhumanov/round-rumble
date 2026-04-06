import { BookOpen, Shield, Zap, Target, Award } from 'lucide-react';
import RulesCard from '../components/tournament/RulesCard';

const Rules: React.FC = () => {
    const rulesList = [
        {
            title: "Кодекс Состязаний",
            desc: "Каждый матч — это шанс доказать своё превосходство. Провал означает исключение. Победа — продвижение к вершине.",
            icon: Shield
        },
        {
            title: "Система Нокаут",
            desc: "Используется классическая олимпийская система (Single Elimination). Одно поражение лишает права на дальнейшую борьбу.",
            icon: Target
        },
        {
            title: "Молниеносный Ход",
            desc: "Используйте кнопку 'Симуляция' для автоматического расчета счетов, если исход битвы предрешен судьбой.",
            icon: Zap
        },
        {
            title: "Триумфатор",
            desc: "Победитель финального матча обретает вечную славу в нашем Зале Славы.",
            icon: Award
        }
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-12 py-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex flex-col items-center text-center gap-4 pb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest ring-1 ring-primary/20">
                    <BookOpen className="h-3 w-3 fill-current" />
                    Правила Арены
                </div>
                <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase text-white leading-[0.85]">
                    Наш <span className="text-primary not-italic">Кодекс</span>
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl font-medium tracking-tight opacity-80">
                    Здесь собраны принципы, по которым живет Арена RoundRumble. Внимательно следуй им, прежде чем бросить вызов.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {rulesList.map((rule, index) => (
                    <RulesCard
                        key={index}
                        {...rule}
                    />
                ))}
            </div>
        </div>
    );
};

export default Rules;