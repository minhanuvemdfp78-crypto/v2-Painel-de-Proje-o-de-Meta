
import React, { useState, useMemo } from 'react';
import { InputPanel } from './components/InputPanel';
import { ProjectionCard } from './components/ProjectionCard';
import { StatCard } from './components/StatCard';
import { 
  BullseyeIcon, 
  BarChartIcon,
  TargetCrosshairIcon,
  PercentIcon,
  MoneyBagIcon,
  CalendarIcon
} from './components/icons';

const App: React.FC = () => {
  // State matching the screenshot
  const [salesGoal, setSalesGoal] = useState<number>(50000);
  const [totalWorkingDays, setTotalWorkingDays] = useState<number>(22);
  const [elapsedWorkingDays, setElapsedWorkingDays] = useState<number>(10);
  const [achievedSales, setAchievedSales] = useState<number>(20000);

  const formatCurrency = (value: number): string => {
    if (isNaN(value) || !isFinite(value)) return "R$ 0,00";
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const calculations = useMemo(() => {
    const validElapsedDays = elapsedWorkingDays > 0 ? elapsedWorkingDays : 1;
    const validTotalDays = totalWorkingDays > 0 ? totalWorkingDays : 1;
    const validSalesGoal = salesGoal > 0 ? salesGoal : 1;

    const remainingWorkingDays = Math.max(0, totalWorkingDays - elapsedWorkingDays);
    const validRemainingDays = remainingWorkingDays > 0 ? remainingWorkingDays : 1;

    const achievedPercentage = (achievedSales / validSalesGoal) * 100;
    const remainingValue = Math.max(0, salesGoal - achievedSales);
    
    const currentDailyAverage = achievedSales / validElapsedDays;
    const dailyAverageNeeded = remainingValue / validRemainingDays;

    const projectedSales = currentDailyAverage * validTotalDays;
    const projectedPercentage = (projectedSales / validSalesGoal) * 100;
    const projectedDifference = projectedSales - salesGoal;

    return {
      remainingWorkingDays,
      achievedPercentage,
      remainingValue,
      dailyAverageNeeded,
      currentDailyAverage,
      projectedSales,
      projectedPercentage,
      projectedDifference,
    };
  }, [salesGoal, totalWorkingDays, elapsedWorkingDays, achievedSales]);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-700">Painel de Projeção de Meta <span className="text-red-600">DIBACENTER</span></h1>
          <p className="text-lg text-gray-500 mt-2">Acompanhe e projete suas vendas para garantir o sucesso do mês.</p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2">
            <InputPanel 
              salesGoal={salesGoal}
              setSalesGoal={setSalesGoal}
              totalWorkingDays={totalWorkingDays}
              setTotalWorkingDays={setTotalWorkingDays}
              elapsedWorkingDays={elapsedWorkingDays}
              setElapsedWorkingDays={setElapsedWorkingDays}
              achievedSales={achievedSales}
              setAchievedSales={setAchievedSales}
              remainingWorkingDays={calculations.remainingWorkingDays}
            />
          </div>

          <div className="lg:col-span-3 space-y-6">
             <ProjectionCard
                projectedPercentage={calculations.projectedPercentage}
                projectedDifference={calculations.projectedDifference}
                formatCurrency={formatCurrency}
             />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
               <StatCard 
                  title="Projeção de Faturamento" 
                  value={formatCurrency(calculations.projectedSales)} 
                  icon={<BullseyeIcon />}
                  iconBgColor="bg-blue-100"
                />
                <StatCard 
                  title="Venda Média Diária (Atual)" 
                  value={formatCurrency(calculations.currentDailyAverage)} 
                  icon={<BarChartIcon />}
                  iconBgColor="bg-sky-100"
                />
                 <StatCard 
                  title="Venda Média Diária (Necessária)" 
                  value={formatCurrency(calculations.dailyAverageNeeded)} 
                  icon={<TargetCrosshairIcon />}
                  iconBgColor="bg-orange-100"
                />
                <StatCard 
                  title="% Meta Atingida (Atual)" 
                  value={`${calculations.achievedPercentage.toFixed(1)}%`}
                  icon={<PercentIcon />}
                  iconBgColor="bg-teal-100"
                />
                <StatCard 
                  title="Faltam para a Meta" 
                  value={formatCurrency(calculations.remainingValue)} 
                  icon={<MoneyBagIcon />}
                  iconBgColor="bg-red-100"
                />
                <StatCard 
                  title="Dias Úteis Restantes" 
                  value={calculations.remainingWorkingDays.toString()}
                  icon={<CalendarIcon />}
                  iconBgColor="bg-green-100"
                />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
