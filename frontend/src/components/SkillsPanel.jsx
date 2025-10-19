import React from 'react';
import { Progress } from './ui/progress';

const SkillsPanel = ({ skills }) => {
  return (
    <div className="p-4">
      <h3 className="text-lg font-bold text-amber-400 mb-4">Skills</h3>
      <div className="space-y-3">
        {skills.map((skill, index) => (
          <div key={index} className="bg-gray-700 p-3 rounded border border-gray-600">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-200">{skill.name}</span>
              <span className="text-amber-400 font-bold">{skill.level}</span>
            </div>
            <div className="h-2 bg-gray-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-600 to-amber-500 transition-all duration-300"
                style={{ width: `${skill.progress}%` }}
              />
            </div>
            <div className="text-xs text-gray-400 mt-1 text-right">{skill.progress}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsPanel;
