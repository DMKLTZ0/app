import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { characterClasses } from '../mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

const CharacterSelect = () => {
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState(null);
  const [characterName, setCharacterName] = useState('');
  const [step, setStep] = useState('select'); // 'select' or 'create'

  const handleCreateCharacter = () => {
    if (characterName.trim()) {
      localStorage.setItem('tibiaCharacter', JSON.stringify({
        name: characterName,
        class: selectedClass.id
      }));
      navigate('/game');
    }
  };

  const handleSelectClass = (charClass) => {
    setSelectedClass(charClass);
    setStep('create');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        {step === 'select' && (
          <div className="text-center mb-8">
            <h1 className="text-6xl font-bold text-amber-500 mb-4" style={{ fontFamily: 'serif', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
              TIBIA 7.6
            </h1>
            <p className="text-xl text-gray-300 mb-8">Select Your Character Class</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {characterClasses.map((charClass) => (
                <Card 
                  key={charClass.id}
                  className="cursor-pointer transition-all hover:scale-105 hover:shadow-2xl bg-gradient-to-b from-gray-800 to-gray-900 border-2 border-amber-700 hover:border-amber-500"
                  onClick={() => handleSelectClass(charClass)}
                >
                  <CardHeader>
                    <CardTitle className="text-2xl text-amber-400">{charClass.name}</CardTitle>
                    <CardDescription className="text-gray-400">{charClass.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-gray-300">
                      <div className="flex justify-between">
                        <span>Base HP:</span>
                        <span className="text-red-400 font-bold">{charClass.baseHP}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Base Mana:</span>
                        <span className="text-blue-400 font-bold">{charClass.baseMana}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HP/Level:</span>
                        <span className="text-green-400">+{charClass.hpGain}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Mana/Level:</span>
                        <span className="text-cyan-400">+{charClass.manaGain}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {step === 'create' && selectedClass && (
          <Card className="max-w-md mx-auto bg-gradient-to-b from-gray-800 to-gray-900 border-2 border-amber-700">
            <CardHeader>
              <CardTitle className="text-3xl text-amber-400 text-center">
                Create {selectedClass.name}
              </CardTitle>
              <CardDescription className="text-center text-gray-400">
                {selectedClass.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-gray-300">Character Name</Label>
                <Input
                  id="name"
                  value={characterName}
                  onChange={(e) => setCharacterName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-2 bg-gray-700 border-gray-600 text-white"
                  maxLength={20}
                />
              </div>

              <div className="bg-gray-700 p-4 rounded space-y-2 text-sm text-gray-300">
                <h3 className="font-bold text-amber-400 mb-2">Starting Stats:</h3>
                <div className="flex justify-between">
                  <span>Health Points:</span>
                  <span className="text-red-400 font-bold">{selectedClass.baseHP}</span>
                </div>
                <div className="flex justify-between">
                  <span>Mana Points:</span>
                  <span className="text-blue-400 font-bold">{selectedClass.baseMana}</span>
                </div>
                <div className="flex justify-between">
                  <span>Level:</span>
                  <span className="text-amber-400 font-bold">8</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => setStep('select')}
                  variant="outline"
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white border-gray-600"
                >
                  Back
                </Button>
                <Button
                  onClick={handleCreateCharacter}
                  disabled={!characterName.trim()}
                  className="flex-1 bg-amber-600 hover:bg-amber-500 text-white"
                >
                  Enter Game
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default CharacterSelect;
