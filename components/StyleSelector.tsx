import React from 'react';
import { STYLE_OPTIONS } from '../constants';

interface StyleSelectorProps {
    onStyleSelect: (style: string) => void;
    isStyling: boolean;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ onStyleSelect, isStyling }) => {
    return (
        <div className="w-full mt-4 p-6 bg-gray-800/50 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-center text-gray-200 mb-4">
                Apply an Artistic Style
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {STYLE_OPTIONS.map(style => (
                    <button
                        key={style.value}
                        onClick={() => onStyleSelect(style.value)}
                        disabled={isStyling}
                        className="px-4 py-2 text-sm font-medium text-white bg-gray-700 rounded-md hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 focus:ring-offset-gray-900 transition-colors disabled:opacity-50 disabled:cursor-wait"
                    >
                        {style.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default StyleSelector;
