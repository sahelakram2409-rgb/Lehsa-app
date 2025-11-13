import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const OnboardingScreen: React.FC = () => {
  const { 
    userName, setUserName, 
    userAge, setUserAge,
    userGender, setUserGender,
    userCountry, setUserCountry,
    completeOnboarding 
  } = useAppContext();

  const [step, setStep] = useState(0);
  const [name, setName] = useState(userName);
  const [age, setAge] = useState(userAge || '');
  const [selectedGender, setSelectedGender] = useState(userGender);
  const [selectedCountry, setSelectedCountry] = useState(userCountry);

  const countries = ['United States', 'United Kingdom', 'Canada', 'Australia', 'India', 'Germany', 'France', 'Japan', 'Brazil', 'Other'];

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Save all data
      setUserName(name);
      setUserAge(age ? parseInt(age) : null);
      setUserGender(selectedGender);
      setUserCountry(selectedCountry);
      completeOnboarding();
    }
  };

  return (
    <div className="onboarding-mode h-full w-full flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-[--text-header] text-center mb-8">Welcome to Lehsa</h1>
        
        {step === 0 && (
          <div className="text-center">
            <h2 className="text-xl font-semibold text-[--text-primary] mb-4">What should we call you?</h2>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full p-4 rounded-lg border-2 border-[--accent-color]/30 bg-white/10 backdrop-blur text-[--text-primary] focus:border-[--accent-color] outline-none"
            />
          </div>
        )}

        {step === 1 && (
          <div className="text-center">
            <h2 className="text-xl font-semibold text-[--text-primary] mb-4">How old are you?</h2>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter your age"
              className="w-full p-4 rounded-lg border-2 border-[--accent-color]/30 bg-white/10 backdrop-blur text-[--text-primary] focus:border-[--accent-color] outline-none"
            />
          </div>
        )}

        {step === 2 && (
          <div className="text-center">
            <h2 className="text-xl font-semibold text-[--text-primary] mb-4">What is your gender?</h2>
            <div className="space-y-3">
              {['Male', 'Female', 'Non-binary', 'Prefer not to say'].map((gender) => (
                <button
                  key={gender}
                  onClick={() => setSelectedGender(gender)}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    selectedGender === gender 
                      ? 'border-[--accent-color] bg-[--accent-color]/20' 
                      : 'border-[--accent-color]/30 hover:border-[--accent-color]'
                  } text-[--text-primary]`}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center">
            <h2 className="text-xl font-semibold text-[--text-primary] mb-4">Where are you from?</h2>
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full p-4 rounded-lg border-2 border-[--accent-color]/30 bg-white/10 backdrop-blur text-[--text-primary] focus:border-[--accent-color] outline-none"
            >
              <option value="">Select a country</option>
              {countries.map((country) => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>
        )}

        <button
          onClick={handleNext}
          className="w-full mt-8 p-4 rounded-lg font-semibold transition-all"
          style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}
        >
          {step === 3 ? 'Get Started' : 'Continue'}
        </button>
      </div>
    </div>
  );
};

export default OnboardingScreen;