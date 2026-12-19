import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PodcastPage from './pages/PodcastPage';
import MediaAIQuestionsPage from './pages/MediaAIQuestionsPage';
import MediaHowWeUseAIPage from './pages/MediaHowWeUseAIPage';
import SpeakingPage from './pages/SpeakingPage';
import SpeakPage from './pages/SpeakPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/podcast" element={<PodcastPage />} />
        <Route path="/press/ai-questions-answered" element={<MediaAIQuestionsPage />} />
        <Route path="/press/how-we-use-ai" element={<MediaHowWeUseAIPage />} />
        <Route path="/speaking" element={<SpeakingPage />} />
        {/* Draft, unlisted: not linked from the nav. Content: src/content/speakOffers.ts */}
        <Route path="/speak" element={<SpeakPage />} />
      </Routes>
    </Router>
  );
}
