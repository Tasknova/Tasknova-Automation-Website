import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { DollarSign, TrendingUp, Clock, Users, Zap, ArrowRight, Lightbulb, CheckCircle2, Target, Rocket } from "lucide-react";

interface Engine {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  hoursPerWeek: number;
  annualValue: number;
  color: string;
}

export default function ROICalculator() {
  const [teamSize, setTeamSize] = useState(10);
  const [avgSalary, setAvgSalary] = useState(75000);
  
  // Engine selection states
  const [selectedEngines, setSelectedEngines] = useState<string[]>(["scrum-master"]);

  const engines: Engine[] = [
    {
      id: "scrum-master",
      name: "Digital Scrum Master",
      description: "Eliminates sprint check-ins & status meetings",
      icon: Target,
      hoursPerWeek: 15,
      annualValue: 78000,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: "crm-coordinator",
      name: "CRM Coordinator",
      description: "Auto-logs every call, email & meeting to Salesforce",
      icon: CheckCircle2,
      hoursPerWeek: 12,
      annualValue: 62400,
      color: "from-purple-500 to-pink-500"
    },
    {
      id: "implementation-manager",
      name: "Pro Implementation Manager",
      description: "Onboards new customers on autopilot",
      icon: Rocket,
      hoursPerWeek: 20,
      annualValue: 104000,
      color: "from-green-500 to-emerald-500"
    }
  ];

  const toggleEngine = (engineId: string) => {
    setSelectedEngines(prev => 
      prev.includes(engineId) 
        ? prev.filter(id => id !== engineId)
        : [...prev, engineId]
    );
  };

  // Calculations
  const hourlyCost = avgSalary / 2080; // Annual hours
  
  // Calculate total hours and value from selected engines
  const selectedEngineData = engines.filter(e => selectedEngines.includes(e.id));
  const totalHoursPerWeek = selectedEngineData.reduce((sum, engine) => sum + engine.hoursPerWeek, 0);
  const totalEngineValue = selectedEngineData.reduce((sum, engine) => sum + engine.annualValue, 0);
  
  const weeklyCost = hourlyCost * totalHoursPerWeek * teamSize;
  const yearlyCost = weeklyCost * 52;
  const totalROI = yearlyCost + totalEngineValue;
  const timeSavedAnnually = totalHoursPerWeek * 52;

  // Calculate ROI percentage (assuming $50k investment)
  const investment = 50000;
  const roiPercentage = ((totalROI - investment) / investment * 100).toFixed(0);

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      {/* Calculator Inputs */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-3xl border-2 border-gray-200 p-8 lg:p-10 shadow-xl"
      >
        <h3 className="text-2xl font-bold text-[#0F172A] mb-6 flex items-center gap-2">
          <Zap className="w-6 h-6 text-[#2563EB]" />
          Select Your Execution Engines
        </h3>

        {/* Engine Selection */}
        <div className="space-y-4 mb-8">
          {engines.map((engine) => {
            const Icon = engine.icon;
            const isSelected = selectedEngines.includes(engine.id);
            
            return (
              <motion.div
                key={engine.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => toggleEngine(engine.id)}
                className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                  isSelected 
                    ? 'border-[#2563EB] bg-gradient-to-r from-[#2563EB]/5 to-[#7C3AED]/5' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'bg-[#2563EB] border-[#2563EB]' : 'border-gray-300'
                  }`}>
                    {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-[#2563EB]' : 'text-gray-400'}`} />
                      <h4 className={`font-bold ${isSelected ? 'text-[#0F172A]' : 'text-gray-700'}`}>
                        {engine.name}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{engine.description}</p>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {engine.hoursPerWeek}hrs/week saved
                      </span>
                      <span className="text-gray-500 flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        ${(engine.annualValue / 1000).toFixed(0)}k/year value
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="h-px bg-gray-200 mb-8"></div>

        <div className="space-y-6">
          {/* Team Size */}
          <div>
            <label className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#2563EB]" />
                Team Size
              </span>
              <span className="text-2xl font-bold text-[#2563EB]">{teamSize}</span>
            </label>
            <input
              type="range"
              min="1"
              max="100"
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-[#2563EB] [&::-webkit-slider-thumb]:to-[#7C3AED] [&::-webkit-slider-thumb]:cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1</span>
              <span>100 employees</span>
            </div>
          </div>

          {/* Average Salary */}
          <div>
            <label className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-[#2563EB]" />
                Avg. Annual Salary
              </span>
              <span className="text-2xl font-bold text-[#2563EB]">${avgSalary.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min="40000"
              max="150000"
              step="5000"
              value={avgSalary}
              onChange={(e) => setAvgSalary(Number(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-[#2563EB] [&::-webkit-slider-thumb]:to-[#7C3AED] [&::-webkit-slider-thumb]:cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>$40k</span>
              <span>$150k</span>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-gradient-to-r from-[#2563EB]/10 to-[#7C3AED]/10 rounded-xl border border-[#2563EB]/20">
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#2563EB]" />
            <span>Select the engines you need and adjust your team size to see ROI</span>
          </p>
        </div>
      </motion.div>

      {/* Results */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <div className="bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-3xl p-8 lg:p-10 text-white shadow-2xl">
          <h3 className="text-xl font-semibold mb-6 opacity-90">Your Potential Annual ROI</h3>
          <div className="text-6xl lg:text-7xl font-black mb-4">
            ${totalROI.toLocaleString()}
          </div>
          <p className="text-lg opacity-90 mb-8">
            That's a <span className="font-bold text-2xl">{roiPercentage}%</span> return on investment
          </p>
          <div className="h-px bg-white/20 mb-6"></div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="opacity-90">Time savings from automation</span>
              <span className="font-bold text-lg">${yearlyCost.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="opacity-90">Efficiency gains from engines</span>
              <span className="font-bold text-lg">${totalEngineValue.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="opacity-90">Hours saved annually</span>
              <span className="font-bold text-lg">{timeSavedAnnually.toLocaleString()} hrs</span>
            </div>
          </div>
        </div>

        {/* Breakdown by Engine */}
        {selectedEngines.length > 0 && (
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6">
            <h4 className="font-bold text-[#0F172A] mb-4 text-sm uppercase tracking-wide">
              Value Breakdown by Engine
            </h4>
            <div className="space-y-3">
              {selectedEngineData.map((engine) => {
                const Icon = engine.icon;
                return (
                  <div key={engine.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#2563EB]" />
                      <span className="text-gray-700">{engine.name}</span>
                    </div>
                    <span className="font-bold text-[#2563EB]">
                      ${(engine.annualValue / 1000).toFixed(0)}k/yr
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Additional Benefits */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 text-center">
            <div className="text-4xl font-bold text-[#2563EB] mb-2">
              {(totalHoursPerWeek * teamSize).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600 font-medium">Hours/Week Saved</div>
          </div>
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 text-center">
            <div className="text-4xl font-bold text-[#7C3AED] mb-2">
              {selectedEngines.length}
            </div>
            <div className="text-sm text-gray-600 font-medium">Engines Deployed</div>
          </div>
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-[#0F172A] to-[#1e293b] rounded-2xl p-6 text-white"
        >
          <p className="text-sm mb-4 opacity-90">
            Based on average client results. Individual results may vary.
          </p>
          <button className="w-full py-4 bg-white text-[#2563EB] font-bold rounded-xl hover:shadow-xl transition-all flex items-center justify-center gap-2 group">
            Get Your Custom ROI Report
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
