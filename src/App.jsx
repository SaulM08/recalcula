import { useEffect, useState } from 'react';
import { CAREERS } from './data/recalculaData';
import { Footer, Navbar, ProgressStepper } from './components/NavbarAndStepper';
import { LandingPage } from './components/LandingPage';
import { TestPage } from './components/TestPage';
import { ResultsPage } from './components/ResultsPage';
import { ExploreCareersPage } from './components/ExploreCareersPage';
import { SimulatorPage } from './components/SimulatorPage';
import { ComparePage } from './components/ComparePage';
import { ProfilePage } from './components/ProfilePage';

// Pre-populated with persona "Liz, 19 años" (Slide 24) so evaluators can test smoothly right away
const DEFAULT_PROFILE = {
  name: 'Liz Mendoza',
  currentUniId: 'ulima',
  currentCareerId: 'ing-industrial',
  currentCycle: 2,
};

const LIZ_DEMO_ANSWERS = {
  q1: 4,
  q2: 4,
  q3: 2,
  q4: 2,
  q5: 4,
  q6: 4,
  q7: 3,
  q8: 2,
  q9: 1,
  q10: 4,
  q11: 3,
  q12: 4,
};

function getCoursesUpToCycle(careerId, cycle) {
  const career = CAREERS.find((c) => c.id === careerId) || CAREERS[0];
  return career.malla.filter((c) => c.cycle <= cycle).map((c) => c.id);
}

export default function App() {
  const [route, setRoute] = useState('home');
  const [profileInitialTab, setProfileInitialTab] = useState('ruta');

  const [studentProfile, setStudentProfile] = useState(DEFAULT_PROFILE);
  const [answers, setAnswers] = useState({});
  const [approvedCourseIds, setApprovedCourseIds] = useState(() =>
    getCoursesUpToCycle(DEFAULT_PROFILE.currentCareerId, DEFAULT_PROFILE.currentCycle)
  );
  const [targetUniId, setTargetUniId] = useState('ulima');
  const [targetCareerId, setTargetCareerId] = useState('marketing');
  const [simulatedCareerIds, setSimulatedCareerIds] = useState(['marketing']);
  const [planCheckedIds, setPlanCheckedIds] = useState(['step1']);
  const [isPremiumDemo, setIsPremiumDemo] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);

  const [completedSteps, setCompletedSteps] = useState({
    test: false,
    carreras: false,
    simulador: false,
    comparar: false,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  const navigate = (nextRoute) => {
    if (nextRoute === 'carreras') {
      setCompletedSteps((prev) => ({ ...prev, carreras: true }));
    }
    if (nextRoute === 'simulador') {
      setCompletedSteps((prev) => ({ ...prev, simulador: true }));
    }
    if (nextRoute === 'comparar') {
      setCompletedSteps((prev) => ({ ...prev, simulador: true, comparar: true }));
    }
    setRoute(nextRoute);
  };

  const handleUpdateProfile = (patch) => {
    setStudentProfile((prev) => {
      const next = { ...prev, ...patch };
      if (patch.currentCareerId || patch.currentCycle) {
        setApprovedCourseIds(getCoursesUpToCycle(next.currentCareerId, next.currentCycle));
      }
      if (patch.currentCareerId && patch.currentCareerId === targetCareerId) {
        const fallback = CAREERS.find((c) => c.id !== patch.currentCareerId);
        if (fallback) setTargetCareerId(fallback.id);
      }
      return next;
    });
  };

  const handleSetAnswer = (qId, val) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const handleCompleteTest = (finalAnswers) => {
    setAnswers(finalAnswers);
    setCompletedSteps((prev) => ({ ...prev, test: true }));
    setRoute('resultados');
  };

  const handleLoadDemoAnswers = () => {
    setAnswers(LIZ_DEMO_ANSWERS);
    setCompletedSteps((prev) => ({ ...prev, test: true }));
    setRoute('resultados');
  };

  const handleSelectCareerToSimulate = (careerId, uniId) => {
    setTargetCareerId(careerId);
    if (uniId) setTargetUniId(uniId);
    setSimulatedCareerIds((prev) => (prev.includes(careerId) ? prev : [...prev, careerId]));
    setCompletedSteps((prev) => ({ ...prev, carreras: true, simulador: true }));
    setRoute('simulador');
  };

  const handleToggleCourse = (courseId) => {
    setApprovedCourseIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const handleSelectUpToCycle = (cycle) => {
    setApprovedCourseIds(getCoursesUpToCycle(studentProfile.currentCareerId, cycle));
  };

  const handleChangeTarget = ({ uniId, careerId }) => {
    if (uniId) setTargetUniId(uniId);
    if (careerId) {
      setTargetCareerId(careerId);
      setSimulatedCareerIds((prev) => (prev.includes(careerId) ? prev : [...prev, careerId]));
    }
  };

  const handleTogglePlanStep = (stepId) => {
    setPlanCheckedIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Navbar
        route={route}
        onNavigate={(r) => {
          if (r === 'perfil') setProfileInitialTab('ruta');
          navigate(r);
        }}
        isPremiumDemo={isPremiumDemo}
      />

      <ProgressStepper
        route={route}
        completedSteps={completedSteps}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {route === 'home' && (
          <LandingPage
            onNavigate={navigate}
            onOpenTestimonials={() => {
              setProfileInitialTab('testimonios');
              setRoute('perfil');
            }}
          />
        )}

        {route === 'test' && (
          <TestPage
            studentProfile={studentProfile}
            onUpdateProfile={handleUpdateProfile}
            answers={answers}
            onSetAnswer={handleSetAnswer}
            onCompleteTest={handleCompleteTest}
            onLoadDemoAnswers={handleLoadDemoAnswers}
          />
        )}

        {route === 'resultados' && (
          <ResultsPage
            studentProfile={studentProfile}
            approvedCourseIds={approvedCourseIds}
            answers={Object.keys(answers).length > 0 ? answers : LIZ_DEMO_ANSWERS}
            onSelectCareerToSimulate={(careerId) => handleSelectCareerToSimulate(careerId)}
            onNavigate={navigate}
            onRetakeTest={() => {
              setAnswers({});
              setRoute('test');
            }}
          />
        )}

        {route === 'carreras' && (
          <ExploreCareersPage
            studentProfile={studentProfile}
            approvedCourseIds={approvedCourseIds}
            onSelectCareerToSimulate={handleSelectCareerToSimulate}
          />
        )}

        {route === 'simulador' && (
          <SimulatorPage
            studentProfile={studentProfile}
            onUpdateProfile={handleUpdateProfile}
            approvedCourseIds={approvedCourseIds}
            onToggleCourse={handleToggleCourse}
            onSelectUpToCycle={handleSelectUpToCycle}
            targetUniId={targetUniId}
            targetCareerId={targetCareerId}
            onChangeTarget={handleChangeTarget}
            simulatedCareerIds={simulatedCareerIds}
            isPremiumDemo={isPremiumDemo}
            onActivatePremiumDemo={() => setIsPremiumDemo(true)}
            onGoToCompare={() => navigate('comparar')}
          />
        )}

        {route === 'comparar' && (
          <ComparePage
            studentProfile={studentProfile}
            approvedCourseIds={approvedCourseIds}
            targetUniId={targetUniId}
            targetCareerId={targetCareerId}
            planCheckedIds={planCheckedIds}
            onTogglePlanStep={handleTogglePlanStep}
            onNavigate={navigate}
            onReportGenerated={() => setReportGenerated(true)}
          />
        )}

        {route === 'perfil' && (
          <ProfilePage
            key={profileInitialTab}
            initialTab={profileInitialTab}
            studentProfile={studentProfile}
            onUpdateProfile={handleUpdateProfile}
            completedSteps={completedSteps}
            reportGenerated={reportGenerated}
            isPremiumDemo={isPremiumDemo}
            onTogglePremiumDemo={() => setIsPremiumDemo((prev) => !prev)}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer
        onNavigate={(r) => {
          setProfileInitialTab('planes');
          navigate(r);
        }}
      />
    </div>
  );
}
