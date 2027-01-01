import React from 'react';

// The review tool runs on the same site. This works only on the Google Cloud server, not on GitHub Pages.
const REVIEW_SITE_URL: string = '/ideas/';

const REQUEST_LINK = 'mailto:sales@innobryx.com?subject=Idea%20review%20request';

const steps = [
  {
    title: 'Share the idea',
    description: 'Describe it in a few sentences, or send a deck or document. We ask about the customer, the market and the evidence you have so far.',
  },
  {
    title: 'See the gaps',
    description: 'An AI expert panel, guided by our coaching frameworks, reviews desirability, viability and feasibility. It lists strengths, gaps, competitors, partners and funding needs.',
  },
  {
    title: 'Test before you build',
    description: 'You get the questions that matter most and low-cost pretotype tests with clear pass and fail marks. The final decision is always yours.',
  },
];

const exampleScores = [
  { name: 'Desirability', score: 60 },
  { name: 'Viability', score: 40 },
  { name: 'Feasibility', score: 52 },
  { name: 'Market', score: 50 },
  { name: 'Survivability', score: 42 },
];

const IdeaReview: React.FC = () => {
  return (
    <section id="idea-review" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Test your startup idea before you build it</h2>
            <p className="text-lg text-slate-300 mb-8">
              Our idea-to-pretotype review shows what you still need to prove, and the cheapest way to prove it.
            </p>
            <ol className="space-y-6 mb-10">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{step.description}</p>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={REQUEST_LINK}
                className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-700 transition-colors"
              >
                Request an idea review
              </a>
              {REVIEW_SITE_URL && (
                <a
                  href={REVIEW_SITE_URL}
                  className="border border-slate-400 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-slate-800 transition-colors"
                >
                  Client sign in
                </a>
              )}
            </div>
            <p className="text-slate-400 mt-4">
              Or email <a href={REQUEST_LINK} className="underline hover:text-white">sales@innobryx.com</a>
            </p>
          </div>

          <div className="bg-white text-slate-800 p-8 rounded-lg shadow-2xl">
            <p className="text-slate-600">Sample review: electronics repair service</p>
            <p className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">Conditional go</p>
            <p className="mt-2 mb-6">
              <span className="text-2xl font-bold text-slate-900">50</span> out of 100
            </p>
            <div className="space-y-4">
              {exampleScores.map((item) => (
                <div key={item.name}>
                  <div className="flex justify-between font-medium mb-1">
                    <span>{item.name}</span>
                    <span>{item.score}</span>
                  </div>
                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${item.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-slate-600 mt-6">
              <span className="font-semibold text-slate-800">Biggest gap:</span> owners clearly feel the problem, but no brand has been asked to pay. Run a small paid trial before building the platform.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IdeaReview;
