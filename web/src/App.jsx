import { useState } from 'react';
import { education, profile } from './content.js';
import { GameProvider } from './game.jsx';
import { useApi } from './hooks.js';
import Contact from './components/Contact.jsx';
import Dialog from './components/Dialog.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Level, { QuestLog } from './components/Level.jsx';
import OpenSource from './components/OpenSource.jsx';
import Projects from './components/Projects.jsx';
import Timeline from './components/Timeline.jsx';
import Commits from './components/Commits.jsx';
import Toolbox from './components/Toolbox.jsx';

export default function App() {
  const [quests, setQuests] = useState(false);
  const showQuests = () => setQuests(true);
  const activity = useApi('/api/activity');

  return (
    <GameProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Level number={1} kicker="Selected work" onQuests={showQuests}
          note="Things I have built. Hover the cards and open the case studies: each interaction is worth XP.">
          <Projects />
        </Level>
        <Level number={2} kicker="2024 → 2026" onQuests={showQuests}
          note={`Work, writing, projects and AI evaluation. ${education.degree}, ${education.school} (CGPA 8.5/10).`}>
          <Timeline />
        </Level>
        <Level number={3} kicker="GitHub data" onQuests={showQuests}
          note="Every coin is a public commit of mine, fetched from GitHub by a Python Worker. When GitHub cannot be reached, a saved copy takes over.">
          <Commits activity={activity} />
        </Level>
        <Level number={4} kicker="In public" onQuests={showQuests}
          note="The same commits by month and language, filterable below, followed by my featured repositories and articles.">
          <OpenSource activity={activity} />
        </Level>
        <Toolbox />
        <Contact onQuests={showQuests} />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.role} · {profile.location}</p>
        <a className="btn" href="#top">↑ Back to the top</a>
      </footer>
      {quests && (
        <Dialog title="Quest log" onClose={() => setQuests(false)}>
          <QuestLog />
        </Dialog>
      )}
    </GameProvider>
  );
}
