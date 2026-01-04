
import React from 'react';
import { ProjectionChartIcon, AlertTriangleIcon } from './icons';

interface ProjectionCardProps {
  projectedPercentage: number;
  projectedDifference: number;
  formatCurrency: (value: number) => string;
}

const ProgressBar: React.FC<{ percentage: number, color: string }> = ({ percentage, color }) => {
  const displayPercentage = isNaN(percentage) || !isFinite(percentage) ? 0 : Math.max(0, percentage);

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-600">Projeção de Entrega</span>
        <span className="text-sm font-bold text-gray-800">{`${(displayPercentage).toFixed(1)}%`}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className={`${color} h-2.5 rounded-full transition-all duration-500`} 
          style={{ width: `${Math.min(displayPercentage, 100)}%` }}
        ></div>
      </div>
    </div>
  );
};


export const ProjectionCard: React.FC<ProjectionCardProps> = ({
  projectedPercentage,
  projectedDifference,
  formatCurrency,
}) => {
  const isOffTrack = projectedPercentage < 100;
  
  const color = isOffTrack ? 'bg-red-500' : 'bg-green-500';
  const alertBgColor = 'bg-red-100';
  const alertTextColor = 'text-red-800';
  const alertBorderColor = 'border-red-300';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-gray-700 flex items-center">
        <ProjectionChartIcon className="w-6 h-6 mr-2 text-blue-600" />
        Projeção de Resultado
      </h2>
      
      {isOffTrack && (
         <div className={`p-4 rounded-md flex items-start space-x-3 ${alertBgColor} border ${alertBorderColor} mb-4`}>
            <AlertTriangleIcon className={`w-5 h-5 flex-shrink-0 ${alertTextColor}`} />
            <div className={alertTextColor}>
                <h3 className="font-bold">Atenção: Ritmo Insuficiente</h3>
                <p className="text-sm">
                    No ritmo atual, a loja não atingirá a meta. Projeção de entrega é de {projectedPercentage.toFixed(1)}%, com um déficit de {formatCurrency(Math.abs(projectedDifference))}.
                </p>
            </div>
         </div>
      )}

      <ProgressBar percentage={projectedPercentage} color={color} />
    </div>
  );
};
