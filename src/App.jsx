import { useState, useCallback, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import ChatSimulator from './components/ChatSimulator';
import PreventionGuide from './components/PreventionGuide';
import ExitPage from './components/ExitPage';

/**
 * App — Root component managing linear stage flow (0-3).
 * Uses a simple state machine via useState.
 */
export default function App() {
  const [stage, setStage] = useState(0);
  const [simulationData, setSimulationData] = useState(null); // tracks simulator choices
  const [preTestData, setPreTestData] = useState(null);
  const [postTestAnswers, setPostTestAnswers] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('hasCompletedCyberTest') === 'true') {
      setIsCompleted(true);
    }
  }, []);

  const goToStage = useCallback((nextStage) => {
    setTransitioning(true);
    setTimeout(() => {
      setStage(nextStage);
      setTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 400);
  }, []);

  const handlePreTestComplete = useCallback((answers) => {
    setPreTestData(answers);
    goToStage(1);
  }, [goToStage]);

  const handleSimulatorComplete = useCallback((simulatorResults) => {
    setSimulationData(simulatorResults);
    goToStage(2);
  }, [goToStage]);

  const handleGuideComplete = useCallback(() => {
    goToStage(3);
  }, [goToStage]);

  const handlePostTestComplete = useCallback((answers) => {
    setPostTestAnswers(answers);
  }, []);

  const handleRestartSimulation = useCallback(() => {
    setSimulationData(null);
    goToStage(1);
  }, [goToStage]);

  const handleGoHome = useCallback(() => {
    setStage(0);
    setSimulationData(null);
    setPreTestData(null);
    setPostTestAnswers(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div
      className={`min-h-screen transition-opacity duration-400 ${
        transitioning ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {stage === 0 && (
        <LandingPage onComplete={handlePreTestComplete} />
      )}
      {stage === 1 && (
        <ChatSimulator onComplete={handleSimulatorComplete} preTestAnswers={preTestData} />
      )}
      {stage === 2 && (
        <PreventionGuide onComplete={handleGuideComplete} />
      )}
      {stage === 3 && (
        <ExitPage
          preTestData={preTestData}
          simulationData={simulationData}
          onPostTestComplete={handlePostTestComplete}
          postTestAnswers={postTestAnswers}
          onRestartSimulation={handleRestartSimulation}
          onGoHome={handleGoHome}
          isCompleted={isCompleted}
        />
      )}
    </div>
  );
}
