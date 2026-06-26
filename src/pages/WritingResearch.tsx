import { ArrowLeft, FlaskConical } from "lucide-react";

const WritingResearch = () => (
  <main className="writing-page">
    <a href="/" className="writing-back"><ArrowLeft size={16} /> Back</a>
    <div className="writing-page-icon"><FlaskConical size={28} strokeWidth={1.5} /></div>
    <h1>Research Notes</h1>
    <p className="writing-page-sub">Papers, findings and deep-dives into ML research. Posts coming soon.</p>
  </main>
);

export default WritingResearch;
