import { ArrowLeft, Lightbulb } from "lucide-react";

const WritingInterests = () => (
  <main className="writing-page">
    <a href="/" className="writing-back"><ArrowLeft size={16} /> Back</a>
    <div className="writing-page-icon"><Lightbulb size={28} strokeWidth={1.5} /></div>
    <h1>Other Interests</h1>
    <p className="writing-page-sub">Thoughts on finance, real estate, and ideas I find compelling. Posts coming soon.</p>
  </main>
);

export default WritingInterests;
