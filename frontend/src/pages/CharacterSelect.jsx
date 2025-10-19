import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { charactersAPI } from '../services/api';
import { characterClasses } from '../mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';

const CharacterSelect = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { toast } = useToast();
  const [selectedClass, setSelectedClass] = useState(null);
  const [characterName, setCharacterName] = useState('');
  const [step, setStep] = useState('list'); // 'list', 'select', or 'create'
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      const data = await charactersAPI.getAll();
      setCharacters(data);
      if (data.length === 0) {
        setStep('select');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load characters',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCharacter = async () => {
    if (!characterName.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a character name',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);
    try {
      const result = await charactersAPI.create(characterName, selectedClass.id);
      localStorage.setItem('tibiaCharacter', JSON.stringify({
        id: result.character.id,
        name: characterName,
        class: selectedClass.id
      }));
      toast({
        title: 'Success',
        description: `${characterName} created!`
      });
      navigate('/game');
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.detail || 'Failed to create character',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCharacter = (character) => {
    localStorage.setItem('tibiaCharacter', JSON.stringify(character));
    navigate('/game');
  };

  const handleSelectClass = (charClass) => {
    setSelectedClass(charClass);
    setStep('create');
  };

  if (loading && step === 'list') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
        <div className="text-amber-500 text-xl">Loading characters...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-amber-500 mb-4" style={{ fontFamily: 'serif', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
            TIBIA 7.6
          </h1>
          
          <div className="flex justify-center gap-4 mb-4">
            <Button
              onClick={logout}
              variant="outline"
              className="bg-red-900 hover:bg-red-800 text-white border-red-700"
            >
              Logout
            </Button>
          </div>
        </div>

        {step === 'list' && characters.length > 0 && (
          <div>
            <p className="text-xl text-gray-300 mb-8 text-center">Select Your Character</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {characters.map((char) => (
                <Card
                  key={char.id}
                  className="cursor-pointer transition-all hover:scale-105 hover:shadow-2xl bg-gradient-to-b from-gray-800 to-gray-900 border-2 border-amber-700 hover:border-amber-500"
                  onClick={() => handleSelectCharacter(char)}
                >
                  <CardHeader>
                    <CardTitle className="text-2xl text-amber-400">{char.name}</CardTitle>
                    <CardDescription className="text-gray-400">
                      Level {char.level} {char.class.charAt(0).toUpperCase() + char.class.slice(1)}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
            <div className="text-center">
              <Button
                onClick={() => setStep('select')}
                className="bg-amber-600 hover:bg-amber-500 text-white"
              >
                Create New Character
              </Button>
            </div>
          </div>
        )}

        {step === 'select' && (
          <div>
            <p className="text-xl text-gray-300 mb-8 text-center">Select Your Character Class</p>
            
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

            {characters.length > 0 && (
              <div className="text-center mt-6">
                <Button
                  onClick={() => setStep('list')}
                  variant="outline"
                  className="bg-gray-700 hover:bg-gray-600 text-white border-gray-600"
                >
                  Back to Character List
                </Button>
              </div>
            )}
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
                  disabled={loading}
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
                  disabled={loading}
                >
                  Back
                </Button>
                <Button
                  onClick={handleCreateCharacter}
                  disabled={!characterName.trim() || loading}
                  className="flex-1 bg-amber-600 hover:bg-amber-500 text-white"
                >
                  {loading ? 'Creating...' : 'Enter Game'}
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
