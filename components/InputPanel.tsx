
import React from 'react';
import { InputGridIcon } from './icons';

interface InputFieldProps {
  id: string;
  label: string;
  value: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  prefix?: string;
  disabled?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({ id, label, value, onChange, prefix, disabled }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
    <div className="relative">
      {prefix && <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">{prefix}</span>}
      <input
        type="number"
        id={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${prefix ? 'pl-10' : ''} ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
      />
    </div>
  </div>
);


interface InputPanelProps {
    salesGoal: number;
    setSalesGoal: (value: number) => void;
    totalWorkingDays: number;
    setTotalWorkingDays: (value: number) => void;
    elapsedWorkingDays: number;
    setElapsedWorkingDays: (value: number) => void;
    achievedSales: number;
    setAchievedSales: (value: number) => void;
    remainingWorkingDays: number;
}

export const InputPanel: React.FC<InputPanelProps> = ({
    salesGoal, setSalesGoal, totalWorkingDays, setTotalWorkingDays,
    elapsedWorkingDays, setElapsedWorkingDays, achievedSales, setAchievedSales,
    remainingWorkingDays
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <h2 className="text-xl font-semibold mb-4 text-gray-700 flex items-center">
        <InputGridIcon className="w-6 h-6 mr-2 text-blue-600" />
        Insira os Dados
      </h2>
      <div className="space-y-4">
        <InputField
          id="salesGoal"
          label="Meta Mensal de Vendas"
          value={salesGoal}
          onChange={(e) => setSalesGoal(Number(e.target.value))}
          prefix="R$"
        />
        <InputField
          id="totalWorkingDays"
          label="Total de Dias Úteis no Mês"
          value={totalWorkingDays}
          onChange={(e) => setTotalWorkingDays(Number(e.target.value))}
        />
        <InputField
          id="elapsedWorkingDays"
          label="Dias Úteis Decorridos"
          value={elapsedWorkingDays}
          onChange={(e) => setElapsedWorkingDays(Number(e.target.value))}
        />
        <InputField
          id="remainingWorkingDays"
          label="Dias Úteis Faltantes"
          value={remainingWorkingDays}
          disabled
        />
        <InputField
          id="achievedSales"
          label="Valor Total Vendido"
          value={achievedSales}
          onChange={(e) => setAchievedSales(Number(e.target.value))}
          prefix="R$"
        />
      </div>
    </div>
  );
};
