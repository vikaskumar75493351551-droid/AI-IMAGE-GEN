
import React from 'react';
import { POSE_OPTIONS } from '../constants';
import { PoseOption } from '../types';

interface PoseSelectorProps {
  selectedPose: string;
  onPoseChange: (pose: string) => void;
}

const PoseSelector: React.FC<PoseSelectorProps> = ({ selectedPose, onPoseChange }) => {
  return (
    <div>
      <label htmlFor="pose-select" className="block text-sm font-medium text-gray-300 mb-2">
        Choose a Style
      </label>
      <select
        id="pose-select"
        value={selectedPose}
        onChange={(e) => onPoseChange(e.target.value)}
        className="block w-full bg-gray-800 border border-gray-600 rounded-md shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
      >
        {POSE_OPTIONS.map((option: PoseOption) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default PoseSelector;
