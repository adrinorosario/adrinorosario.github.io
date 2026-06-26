import { ArrowLeft, Sparkles } from "lucide-react";

const WritingCurrent = () => (
  <main className="writing-page">
    <a href="/" className="writing-back"><ArrowLeft size={16} /> Back</a>
    <div className="writing-page-icon"><Sparkles size={28} strokeWidth={1.5} /></div>
    <h1>What I'm Working On</h1>
    <p className="writing-page-sub">Current projects, open questions, and things I'm figuring out. Posts coming soon.</p>
  </main>
);

export default WritingCurrent;
