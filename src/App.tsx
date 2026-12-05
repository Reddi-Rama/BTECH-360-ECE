import * as katex from "katex";
import "katex/dist/katex.min.css";
import { useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronDown,
  ChevronUp, GraduationCap, Menu, Radio, CircuitBoard,
  Target, X, Zap, ShieldCheck, Cpu, Network
} from "lucide-react";
import {
  eceCurriculum,
  type EceSubject,
  type CurriculumUnit,
  type LearningConcept
} from "./data/curriculum";
import "./App.css";
import { amplitudeModulationLesson, amplitudeModulationPractice } from "./data/lessons/communication/amplitude-modulation";
import { frequencyModulationLesson } from "./data/lessons/communication/frequency-modulation";
import { digitalModulationLesson } from "./data/lessons/communication/digital-modulation";
import { cellularCommunicationLesson } from "./data/lessons/communication/cellular-communication";
import { lteArchitectureLesson } from "./data/lessons/communication/lte-architecture";
import { fiveGArchitectureLesson } from "./data/lessons/communication/five-g-architecture";
import { sixGNetworksLesson } from "./data/lessons/communication/six-g-networks";
import { electromagneticWavePropagationLesson } from "./data/lessons/communication/electromagnetic-wave-propagation";
import { antennaFundamentalsLesson } from "./data/lessons/communication/antenna-fundamentals";
import { antennaTypesApplicationsLesson } from "./data/lessons/communication/antenna-types-applications";
import { rfDesignLesson } from "./data/lessons/communication/rf-design";
import { satelliteFundamentalsLesson } from "./data/lessons/communication/satellite-fundamentals";
import { satelliteOrbitsLinksLesson } from "./data/lessons/communication/satellite-orbits-links";
import { opticalFiberFundamentalsLesson } from "./data/lessons/communication/optical-fiber-fundamentals";
import { opticalFiberCommunicationLesson } from "./data/lessons/communication/optical-fiber-communication";
import { computerCommunicationNetworksLesson } from "./data/lessons/communication/computer-communication-networks";
import { routingNetworkSecurityLesson } from "./data/lessons/communication/routing-network-security";
import { radarNavigationSystemsLesson } from "./data/lessons/communication/radar-navigation-systems";
import { informationTheoryErrorControlLesson } from "./data/lessons/communication/information-theory-error-control";
import { SemiconductorPhysicsLesson } from "./data/lessons/communication/semiconductor-physics";

const subjectIcons = [Radio, CircuitBoard, Zap, Cpu, Target];

function BrandHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <a className="brand" href="/">
          <span className="brand-mark"><GraduationCap size={22} /></span>
          <span className="brand-copy">
            <strong>BTECH <span>360</span></strong>
            <small>ENGINEERING LEARNING PLATFORM</small>
          </span>
          <span className="edition-tag">ECE EDITION</span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          <a href="/">Home</a>
          <a href="/#subjects">Subjects</a>
          <a href="/#features">Features</a>
          <a href="/#about">About</a>
          <a className="nav-cta" href="/#subjects">Start Learning <ArrowRight size={15} /></a>
        </nav>
      </div>
    </header>
  );
}

function HomePage() {
  return (
    <div className="site-shell">
      <BrandHeader />

      <main>
        <section className="hero-section">
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="eyebrow"><span /> BTECH 360 · ECE EDITION</span>
              <h1>Learn Engineering.<br /><span>Build Your Future.</span></h1>
              <p>
                A structured learning platform for Electronics and Communication
                Engineering. Explore concepts, understand fundamentals and
                strengthen your technical knowledge through organized lessons.
              </p>

              <div className="hero-actions">
                <a className="button-primary" href="#subjects">
                  Explore Subjects <ArrowRight size={16} />
                </a>
                <a className="button-secondary" href="#features">
                  Explore Features
                </a>
              </div>

              <div className="hero-trust">
                <span><ShieldCheck size={15} /> Structured curriculum</span>
                <span><BookOpen size={15} /> Concept-based learning</span>
              </div>
            </div>

            <div className="hero-image">
              <img
                src="/images/ece-hero.png"
                alt="Electronics and communication engineering"
              />
            </div>
          </div>
        </section>

        <section className="highlights">
          <div className="highlight-item"><strong>05</strong><span>ECE Subjects</span></div>
          <div className="highlight-item"><strong>25</strong><span>Learning Units</span></div>
          <div className="highlight-item"><strong>100</strong><span>Learning Concepts</span></div>
          <div className="highlight-item"><strong>360°</strong><span>Learning Experience</span></div>
        </section>

        <section className="section-wrap" id="features">
          <div className="section-heading">
            <span className="section-label">THE LEARNING EXPERIENCE</span>
            <h2>Everything You Need to <span>Learn Better.</span></h2>
            <p>
              Build your understanding through a structured approach to
              engineering education, from fundamental concepts to practical applications.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-card-top"><BookOpen size={23} /><span>01</span></div>
              <h3>Structured Lessons</h3>
              <p>Learn through organized subjects, units and individual learning concepts.</p>
            </article>
            <article className="feature-card">
              <div className="feature-card-top"><Network size={23} /><span>02</span></div>
              <h3>Visual Understanding</h3>
              <p>Study engineering concepts with diagrams, formulas and technical examples.</p>
            </article>
            <article className="feature-card">
              <div className="feature-card-top"><CheckCircle2 size={23} /><span>03</span></div>
              <h3>Revision Support</h3>
              <p>Strengthen your knowledge with key points, examples and revision material.</p>
            </article>
          </div>
        </section>

        <section className="subjects-section" id="subjects">
          <div className="section-wrap">
            <div className="subjects-heading">
              <div className="section-heading">
                <span className="section-label">YOUR LEARNING PATH</span>
                <h2>Explore ECE <span>Subjects.</span></h2>
                <p>Five subject areas covering essential Electronics and Communication Engineering topics.</p>
              </div>
              <div className="subject-count">05 SUBJECT AREAS</div>
            </div>

            <div className="subject-grid">
              {eceCurriculum.map((subject, index) => {
                const Icon = subjectIcons[index] || BookOpen;
                const lessonCount = subject.units.reduce(
                  (total, unit) => total + unit.concepts.length, 0
                );

                return (
                  <a className="subject-card" href={`/subjects/${subject.code}`} key={subject.code}>
                    <div className="subject-card-top">
                      <Icon size={25} />
                      <span className="subject-code">SUBJECT {subject.code}</span>
                    </div>
                    <h3>{subject.title}</h3>
                    <p>{subject.description}</p>
                    <div className="subject-link">
                      Explore Subject <ArrowRight size={15} />
                    </div>
                    <div className="subject-meta">
                      {subject.units.length} Units · {lessonCount} Concepts
                    </div>
                  </a>
                );
              })}
            </div>
            <p className="curriculum-note">
              Curriculum organized into learning units and concepts for systematic study.
            </p>
          </div>
        </section>

        <section className="section-wrap">
          <div className="learning-panel">
            <div className="learning-copy">
              <span className="section-label">START YOUR JOURNEY</span>
              <h2>Make Every Concept Count.</h2>
              <p>
                Explore your subjects, follow the learning sequence and build
                strong engineering fundamentals one concept at a time.
              </p>
              <a className="button-primary" href="#subjects">
                Browse ECE Subjects <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap">
            <div className="about-inner">
              <div className="about-icon"><GraduationCap size={25} /></div>
              <div>
                <span className="section-label">ABOUT BTECH 360</span>
                <h2>One Platform for Your ECE Learning Journey</h2>
                <p>
                  BTECH 360 ECE Edition organizes Electronics and Communication
                  Engineering subjects into units and learning concepts, creating
                  a clear path for academic learning and technical revision.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <span className="brand-mark"><GraduationCap size={18} /></span>
        <strong>BTECH <span>360</span></strong>
      </div>
      <span className="footer-edition">ECE EDITION</span>
      <p>Engineering learning, organized.</p>
      <span className="copyright">© 2026 BTECH 360</span>
    </footer>
  );
}

function SubjectPage({ subject }: { subject: EceSubject }) {
  const [expanded, setExpanded] = useState<string | null>(subject.units[0]?.id ?? null);
  const Icon = subjectIcons[Number(subject.code) - 1] || BookOpen;

  return (
    <div className="subject-details-page">
      <div className="details-header">
        <a className="brand" href="/">
          <span className="brand-mark"><GraduationCap size={21} /></span>
          <span className="brand-copy">
            <strong>BTECH <span>360</span></strong>
            <small>ECE EDITION</small>
          </span>
        </a>
        <a className="details-back" href="/"><ArrowLeft size={15} /> All Subjects</a>
      </div>

      <main className="details-content">
        <a className="back-link" href="/"><ArrowLeft size={15} /> Back to Subjects</a>

        <section className="details-hero">
          <div className="details-icon"><Icon size={27} /></div>
          <span className="section-label">SUBJECT {subject.code}</span>
          <h1>{subject.title}</h1>
          <p>{subject.description}</p>
          <div className="curriculum-meta">
            <span>{subject.units.length} Learning Units</span>
            <span>{subject.units.reduce((n, u) => n + u.concepts.length, 0)} Learning Concepts</span>
          </div>
        </section>

        <section className="details-overview">
          <span className="section-label">SUBJECT CURRICULUM</span>
          <h2>Units and Learning Concepts</h2>
          <p>Choose a unit to view its learning concepts and open an individual lesson.</p>
        </section>

        <div className="unit-list">
          {subject.units.map((unit, index) => (
            <UnitCard
              key={unit.id}
              unit={unit}
              index={index}
              expanded={expanded === unit.id}
              onToggle={() => setExpanded(expanded === unit.id ? null : unit.id)}
              subjectCode={subject.code}
            />
          ))}
        </div>
      </main>

      <div className="details-footer">© 2026 BTECH 360 — ECE Edition</div>
    </div>
  );
}

function UnitCard({
  unit, index, expanded, onToggle, subjectCode
}: {
  unit: CurriculumUnit;
  index: number;
  expanded: boolean;
  onToggle: () => void;
  subjectCode: string;
}) {
  return (
    <section className={`unit-card ${expanded ? "expanded" : ""}`}>
      <button className="unit-toggle" onClick={onToggle} aria-expanded={expanded}>
        <span className="unit-number">{String(index + 1).padStart(2, "0")}</span>
        <span className="unit-title-wrap">
          <strong>{unit.title}</strong>
          <small>{unit.concepts.length} Learning Concepts</small>
        </span>
        {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      {expanded && (
        <div className="concept-list">
          <p className="unit-description">{unit.description}</p>
          {unit.concepts.map((concept, i) => (
            <a
              className="concept-link"
              key={concept.id}
              href={`/subjects/${subjectCode}/units/${unit.id}/lessons/${concept.id}`}
            >
              <span className="concept-number">{String(i + 1).padStart(2, "0")}</span>
              <span>{concept.title}</span>
              <ArrowRight size={16} />
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

function LessonPage({
  subject, unit, concept
}: {
  subject: EceSubject;
  unit: CurriculumUnit;
  concept: LearningConcept;
}) {
  const allConcepts = subject.units.flatMap(u =>
    u.concepts.map(c => ({ unit: u, concept: c }))
  );
  const currentIndex = allConcepts.findIndex(item => item.concept.id === concept.id);
  const previous = allConcepts[currentIndex - 1];
  const next = allConcepts[currentIndex + 1];

  return (
    <div className="subject-details-page">
      <div className="details-header">
        <a className="brand" href="/">
          <span className="brand-mark"><GraduationCap size={21} /></span>
          <span className="brand-copy"><strong>BTECH <span>360</span></strong><small>ECE EDITION</small></span>
        </a>
        <a className="details-back" href={`/subjects/${subject.code}`}>
          <ArrowLeft size={15} /> Subject Units
        </a>
      </div>

      <main className="lesson-page">
        <a className="back-link" href={`/subjects/${subject.code}`}>
          <ArrowLeft size={15} /> {subject.title}
        </a>

        <div className="lesson-breadcrumb">{unit.title} / Learning Concept {currentIndex + 1}</div>

        <article className="lesson-article">
          <span className="section-label">SUBJECT {subject.code} · LESSON {currentIndex + 1}</span>
          <h1>{concept.title}</h1>
          <p className="lesson-intro">{concept.description}</p>

          <section className="lesson-section">
            <h2>Learning Objectives</h2>
            <p>After completing this learning concept, you should be able to:</p>
            <ul className="objective-list">
              {concept.objectives.map((objective, i) => (
                <li key={i}><CheckCircle2 size={18} /> {objective}</li>
              ))}
            </ul>
          </section>

          {concept.id === "ecd-1-1" ? (<SemiconductorPhysicsLesson />) : concept.id === "csn-5-4" ? (<InformationTheoryErrorControlLesson />) : concept.id === "csn-5-3" ? (<RadarNavigationSystemsLesson />) : concept.id === "csn-5-2" ? (<RoutingNetworkSecurityLesson />) : concept.id === "csn-5-1" ? (<ComputerCommunicationNetworksLesson />) : concept.id === "csn-4-4" ? (<OpticalFiberCommunicationLesson />) : concept.id === "csn-4-3" ? (<OpticalFiberFundamentalsLesson />) : concept.id === "csn-4-2" ? (<SatelliteOrbitsLinksLesson />) : concept.id === "csn-4-1" ? (<SatelliteFundamentalsLesson />) : concept.id === "csn-3-4" ? (<RFDesignLesson />) : concept.id === "csn-3-3" ? (<AntennaTypesApplicationsLesson />) : concept.id === "csn-3-2" ? (<AntennaFundamentalsLesson />) : concept.id === "csn-3-1" ? (<ElectromagneticWavePropagationLesson />) : concept.id === "csn-2-4" ? (<SixGArchitectureLesson />) : concept.id === "csn-2-3" ? (<FiveGArchitectureLesson />) : concept.id === "csn-2-2" ? (<LTEArchitectureLesson />) : concept.id === "csn-2-1" ? (<CellularCommunicationLesson />) : concept.id === "csn-1-4" ? (<DigitalModulationLesson />) : concept.id === "csn-1-3" ? (<FMLesson />) : concept.id === "csn-1-2" ? (
            <AmLesson />
          ) : (
            <section className="lesson-section">
              <h2>Concept Overview</h2>
              <p>{concept.description}</p>
              <div className="syllabus-notice">
                <strong>Detailed lesson content</strong>
                <p>
                  This learning concept is part of the curriculum structure.
                  Its complete textbook-style explanation, diagrams, formulas,
                  worked examples and revision questions will be developed
                  lesson by lesson.
                </p>
              </div>
            </section>
          )}

          <div className="lesson-navigation">
            {previous ? (
              <a href={`/subjects/${subject.code}/units/${previous.unit.id}/lessons/${previous.concept.id}`}>
                <ArrowLeft size={16} /><span><small>PREVIOUS LESSON</small>{previous.concept.title}</span>
              </a>
            ) : <span />}

            {next && (
              <a href={`/subjects/${subject.code}/units/${next.unit.id}/lessons/${next.concept.id}`}>
                <span><small>NEXT LESSON</small>{next.concept.title}</span><ArrowRight size={16} />
              </a>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

function FigureFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">{title}</div>
      {children}
    </figure>
  );
}

function AMBlockDiagram() {
  return (
    <FigureFrame title="Figure 1: Block diagram of an AM system">
      <svg viewBox="0 0 720 190" role="img" aria-label="Message and carrier signals enter an AM modulator to produce an amplitude modulated signal">
        <defs>
          <marker id="am-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6" fill="none" stroke="#475569" strokeWidth="1.2" />
          </marker>
        </defs>
        <rect x="12" y="20" width="170" height="55" rx="9" fill="#EFF6FF" stroke="#3157C8" strokeWidth="2" />
        <text x="97" y="43" textAnchor="middle" fontSize="16" fontWeight="600" fill="#1E3A8A">Message signal</text>
        <text x="97" y="62" textAnchor="middle" fontSize="14" fill="#334155">m(t)</text>
        <rect x="12" y="115" width="170" height="55" rx="9" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
        <text x="97" y="138" textAnchor="middle" fontSize="16" fontWeight="600" fill="#5B21B6">Carrier signal</text>
        <text x="97" y="157" textAnchor="middle" fontSize="14" fill="#334155">c(t)</text>
        <path d="M182 47 H245 V82 H290 M182 142 H245 V108 H290" fill="none" stroke="#475569" strokeWidth="2" markerEnd="url(#am-arrow)" />
        <rect x="292" y="57" width="150" height="76" rx="12" fill="#FFF7ED" stroke="#D97706" strokeWidth="2" />
        <text x="367" y="88" textAnchor="middle" fontSize="17" fontWeight="600" fill="#92400E">AM Modulator</text>
        <text x="367" y="110" textAnchor="middle" fontSize="13" fill="#78350F">Amplitude variation</text>
        <path d="M442 95 H515" fill="none" stroke="#475569" strokeWidth="2" markerEnd="url(#am-arrow)" />
        <rect x="518" y="57" width="188" height="76" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <text x="612" y="88" textAnchor="middle" fontSize="17" fontWeight="600" fill="#065F46">AM output</text>
        <text x="612" y="111" textAnchor="middle" fontSize="14" fill="#334155">s(t)</text>
      </svg>
      <figcaption>The message controls the carrier amplitude inside the modulator.</figcaption>
    </FigureFrame>
  );
}

function AMWaveforms() {
  return (
    <FigureFrame title="Figure 2: Message, carrier and AM waveforms">
      <svg viewBox="0 0 720 350" role="img" aria-label="Message waveform, high frequency carrier waveform and amplitude modulated waveform">
        <g stroke="#CBD5E1" strokeWidth="1">
          <line x1="120" y1="82" x2="700" y2="82" />
          <line x1="120" y1="180" x2="700" y2="180" />
          <line x1="120" y1="282" x2="700" y2="282" />
        </g>
        <g fill="#334155" fontSize="15" fontWeight="600">
          <text x="12" y="55">Message</text>
          <text x="12" y="73" fontSize="12" fontWeight="400">m(t)</text>
          <text x="12" y="153">Carrier</text>
          <text x="12" y="171" fontSize="12" fontWeight="400">c(t)</text>
          <text x="12" y="253">AM signal</text>
          <text x="12" y="271" fontSize="12" fontWeight="400">s(t)</text>
        </g>
        <path d="M120 82 C165 20 210 20 255 82 S345 144 390 82 S480 20 525 82 S615 144 660 82" fill="none" stroke="#3157C8" strokeWidth="3" />
        <path d="M120 180 C126 146 132 146 138 180 S150 214 156 180 S168 146 174 180 S186 214 192 180 S204 146 210 180 S222 214 228 180 S240 146 246 180 S258 214 264 180 S276 146 282 180 S294 214 300 180 S312 146 318 180 S330 214 336 180 S348 146 354 180 S366 214 372 180 S384 146 390 180 S402 214 408 180 S420 146 426 180 S438 214 444 180 S456 146 462 180 S474 214 480 180 S492 146 498 180 S510 214 516 180 S528 146 534 180 S546 214 552 180 S564 146 570 180 S582 214 588 180 S600 146 606 180 S618 214 624 180 S636 146 642 180 S654 214 660 180" fill="none" stroke="#7C3AED" strokeWidth="2" />
        <path d="M120 282 C165 226 210 226 255 282 S345 338 390 282 S480 226 525 282 S615 338 660 282" fill="none" stroke="#3157C8" strokeWidth="1.8" strokeDasharray="6 5" />
        <path d="M120 282 C126 253 132 253 138 282 S150 311 156 282 S168 253 174 282 S186 311 192 282 S204 253 210 282 S222 311 228 282 S240 253 246 282 S258 311 264 282 S276 253 282 282 S294 311 300 282 S312 253 318 282 S330 311 336 282 S348 253 354 282 S366 311 372 282 S384 253 390 282 S402 311 408 282 S420 253 426 282 S438 311 444 282 S456 253 462 282 S474 311 480 282 S492 253 498 282 S510 311 516 282 S528 253 534 282 S546 311 552 282 S564 253 570 282 S582 311 588 282 S600 253 606 282 S618 311 624 282 S636 253 642 282 S654 311 660 282" fill="none" stroke="#DC5A45" strokeWidth="2" />
        <path d="M120 282 C165 338 210 338 255 282 S345 226 390 282 S480 338 525 282 S615 226 660 282" fill="none" stroke="#3157C8" strokeWidth="1.8" strokeDasharray="6 5" />
        <g fill="#64748B" fontSize="12"><text x="680" y="302">Time</text><text x="680" y="200">Time</text><text x="680" y="102">Time</text></g>
      </svg>
      <figcaption>The AM waveform has a high-frequency carrier whose envelope follows the lower-frequency message signal.</figcaption>
    </FigureFrame>
  );
}

function AMSpectrum() {
  return (
    <FigureFrame title="Figure 3: Frequency spectrum of single-tone AM">
      <svg viewBox="0 0 720 230" role="img" aria-label="AM frequency spectrum with lower sideband, carrier and upper sideband">
        <line x1="85" y1="170" x2="675" y2="170" stroke="#475569" strokeWidth="2" />
        <path d="M675 170 l-10 -6 v12 z" fill="#475569" />
        <g strokeWidth="3">
          <line x1="210" y1="170" x2="210" y2="100" stroke="#0F766E" />
          <line x1="380" y1="170" x2="380" y2="35" stroke="#3157C8" />
          <line x1="550" y1="170" x2="550" y2="100" stroke="#0F766E" />
        </g>
        <g fill="#334155" fontSize="16" textAnchor="middle">
          <text x="210" y="195">f_c − f_m</text>
          <text x="380" y="195">f_c</text>
          <text x="550" y="195">f_c + f_m</text>
          <text x="210" y="88" fontWeight="600">LSB</text>
          <text x="380" y="25" fontWeight="600">Carrier</text>
          <text x="550" y="88" fontWeight="600">USB</text>
          <text x="375" y="222" fontSize="13">Frequency →</text>
        </g>
      </svg>
      <figcaption>The carrier is at f_c, with the two sidebands located f_m above and below it.</figcaption>
    </FigureFrame>
  );
}

function AMModulationCases() {
  return (
    <FigureFrame title="Figure 4: AM waveforms at different modulation depths">
      <svg viewBox="0 0 720 285" role="img" aria-label="Comparison of under modulation, 100 percent modulation and over modulation">
        <g fill="#334155" fontSize="14" fontWeight="600">
          <text x="12" y="58">Under-modulation</text>
          <text x="12" y="151">100% modulation</text>
          <text x="12" y="244">Over-modulation</text>
        </g>
        <g stroke="#CBD5E1" strokeWidth="1">
          <line x1="180" y1="55" x2="700" y2="55" />
          <line x1="180" y1="148" x2="700" y2="148" />
          <line x1="180" y1="241" x2="700" y2="241" />
        </g>
        <path d="M180 55 C220 25 260 25 300 55 S380 85 420 55 S500 25 540 55 S620 85 660 55" fill="none" stroke="#3157C8" strokeWidth="2" strokeDasharray="5 4" />
        <path d="M180 55 C186 35 192 35 198 55 S210 75 216 55 S228 35 234 55 S246 75 252 55 S264 35 270 55 S282 75 288 55 S300 35 306 55 S318 75 324 55 S336 35 342 55 S354 75 360 55 S372 35 378 55 S390 75 396 55 S408 35 414 55 S426 75 432 55 S444 35 450 55 S462 75 468 55 S480 35 486 55 S498 75 504 55 S516 35 522 55 S534 75 540 55 S552 35 558 55 S570 75 576 55 S588 35 594 55 S606 75 612 55 S624 35 630 55 S642 75 648 55 S660 35 666 55" fill="none" stroke="#DC5A45" strokeWidth="2" />
        <path d="M180 148 C220 108 260 108 300 148 S380 188 420 148 S500 108 540 148 S620 188 660 148" fill="none" stroke="#3157C8" strokeWidth="2" strokeDasharray="5 4" />
        <path d="M180 148 C186 118 192 118 198 148 S210 178 216 148 S228 118 234 148 S246 178 252 148 S264 118 270 148 S282 178 288 148 S300 118 306 148 S318 178 324 148 S336 118 342 148 S354 178 360 148 S372 118 378 148 S390 178 396 148 S408 118 414 148 S426 178 432 148 S444 118 450 148 S462 178 468 148 S480 118 486 148 S498 178 504 148 S516 118 522 148 S534 178 540 148 S552 118 558 148 S570 178 576 148 S588 118 594 148 S606 178 612 148 S624 118 630 148 S642 178 648 148 S660 118 666 148" fill="none" stroke="#DC5A45" strokeWidth="2" />
        <path d="M180 241 C220 205 260 205 300 241 S380 277 420 241 S500 205 540 241 S620 277 660 241" fill="none" stroke="#3157C8" strokeWidth="2" strokeDasharray="5 4" />
        <path d="M180 241 C186 205 192 205 198 241 S210 277 216 241 S228 205 234 241 S246 277 252 241 S264 205 270 241 S282 277 288 241 S300 205 306 241 S318 277 324 241 S336 205 342 241 S354 277 360 241 S372 205 378 241 S390 277 396 241 S408 205 414 241 S426 277 432 241 S444 205 450 241 S462 277 468 241 S480 205 486 241 S498 277 504 241 S516 205 522 241 S534 277 540 241 S552 205 558 241 S570 277 576 241 S588 205 594 241 S606 277 612 241 S624 205 630 241 S642 277 648 241 S660 205 666 241" fill="none" stroke="#DC5A45" strokeWidth="2" />
        <g fill="#64748B" fontSize="12"><text x="180" y="95">μ &lt; 1</text><text x="180" y="188">μ = 1</text><text x="180" y="281">μ &gt; 1</text></g>
      </svg>
      <figcaption>As the modulation index increases beyond one, the envelope becomes distorted.</figcaption>
    </FigureFrame>
  );
}
function AmLesson() {
  const lesson = amplitudeModulationLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.learningObjectives.map((item, i) => (
            <li key={i}><CheckCircle2 size={18} /> {item}</li>
          ))}
        </ul>
      </section>

      {lesson.sections.map((section) => (
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs?.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          {section.id === "working" && <AMBlockDiagram />}
          {section.id === "signals" && <AMWaveforms />}
          {section.id === "frequency" && <AMSpectrum />}
          {section.id === "types" && <AMModulationCases />}

          {section.points && (
            <ul>
              {section.points.map((point, i) => <li key={i}>{point}</li>)}
            </ul>
          )}

          {section.formulas?.map((formula, i) => (
            <div className="formula-box" key={i}>
              <div>{formula}</div>
            </div>
          ))}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((header, i) => <th key={i}>{header}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => <td key={j}>{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section.note && (
            <div className="syllabus-notice">
              <strong>Important note</strong>
              <p>{section.note}</p>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Solved Numerical Problems</h2>
        {amplitudeModulationPractice.solvedExamples.map((example, i) => (
          <div className="example-box" key={i}>
            <h3>{example.title}</h3>
            <p>{example.problem}</p>
            {example.steps.map((step, j) => <p key={j}>{step}</p>)}
            <p><strong>{example.answer}</strong></p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Practice Questions</h2>
        {amplitudeModulationPractice.practiceQuestions.map((item, i) => (
          <details className="example-box" key={i}>
            <summary>{i + 1}. {item.question}</summary>
            <p><strong>Answer:</strong> {item.answer}</p>
          </details>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question, i) => <li key={i}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function FMGenerationDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 1: Block diagram of FM generation</div>
      <svg viewBox="0 0 700 170" role="img" aria-label="FM generation block diagram">
        <defs><marker id="fm-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#475569" strokeWidth="1.2"/></marker></defs>
        <rect x="10" y="53" width="150" height="60" rx="9" fill="#EFF6FF" stroke="#3157C8" strokeWidth="2"/>
        <text x="85" y="78" textAnchor="middle" fill="#1E3A8A" fontSize="15" fontWeight="600">Message signal</text>
        <text x="85" y="98" textAnchor="middle" fill="#334155" fontSize="13">m(t)</text>
        <path d="M160 83 H260" stroke="#475569" strokeWidth="2" markerEnd="url(#fm-arr)"/>
        <rect x="263" y="53" width="170" height="60" rx="9" fill="#FFF7ED" stroke="#D97706" strokeWidth="2"/>
        <text x="348" y="78" textAnchor="middle" fill="#92400E" fontSize="16" fontWeight="600">FM Modulator</text>
        <text x="348" y="98" textAnchor="middle" fill="#78350F" fontSize="13">Frequency control</text>
        <path d="M433 83 H525" stroke="#475569" strokeWidth="2" markerEnd="url(#fm-arr)"/>
        <rect x="528" y="53" width="160" height="60" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
        <text x="608" y="78" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="600">FM Output</text>
        <text x="608" y="98" textAnchor="middle" fill="#334155" fontSize="13">s(t)</text>
      </svg>
      <figcaption>The modulator changes carrier frequency according to the message signal.</figcaption>
    </figure>
  );
}

function FMWaveformDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 2: Frequency variations in FM</div>
      <svg viewBox="0 0 700 300" role="img" aria-label="FM waveform showing constant amplitude and varying frequency">
        <g stroke="#CBD5E1"><line x1="110" y1="60" x2="680" y2="60"/><line x1="110" y1="150" x2="680" y2="150"/><line x1="110" y1="245" x2="680" y2="245"/></g>
        <g fill="#334155" fontSize="14" fontWeight="600"><text x="12" y="55">Message</text><text x="12" y="145">Carrier</text><text x="12" y="240">FM signal</text></g>
        <path d="M110 60 C155 10 200 10 245 60 S335 110 380 60 S470 10 515 60 S605 110 650 60" fill="none" stroke="#3157C8" strokeWidth="2.5"/>
        <path d="M110 150 C125 120 140 120 155 150 S185 180 200 150 S230 120 245 150 S275 180 290 150 S320 120 335 150 S365 180 380 150 S410 120 425 150 S455 180 470 150 S500 120 515 150 S545 180 560 150 S590 120 605 150 S635 180 650 150" fill="none" stroke="#7C3AED" strokeWidth="2"/>
        <path d="M110 245 C114 215 118 215 122 245 S130 275 134 245 S142 215 146 245 S154 275 158 245 S166 215 170 245 S178 275 182 245 S190 215 194 245 S202 275 206 245 S214 215 218 245 S226 275 230 245 S238 215 242 245 S250 275 254 245 S262 215 266 245 S274 275 278 245 S286 215 290 245 S298 275 302 245 S310 215 314 245 S322 275 326 245 S334 215 338 245 S346 275 350 245 S358 215 362 245 S370 275 374 245 S382 215 386 245 S394 275 398 245 S406 215 410 245 S418 275 422 245 S430 215 434 245 S442 275 446 245 S454 215 458 245 S466 275 470 245 S478 215 482 245 S490 275 494 245 S502 215 506 245 S514 275 518 245 S526 215 530 245 S538 275 542 245 S550 215 554 245 S562 275 566 245 S574 215 578 245 S586 275 590 245 S598 215 602 245 S610 275 614 245 S622 215 626 245 S634 275 638 245 S646 215 650 245" fill="none" stroke="#DC5A45" strokeWidth="2"/>
        <g fill="#64748B" fontSize="12"><text x="130" y="200">Higher frequency</text><text x="410" y="200">Lower frequency</text><text x="620" y="290">Time →</text></g>
      </svg>
      <figcaption>In FM, amplitude stays constant while the spacing between cycles changes. This schematic illustrates the principle.</figcaption>
    </figure>
  );
}

function FMSpectrumDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 3: Conceptual FM frequency spectrum</div>
      <svg viewBox="0 0 700 220" role="img" aria-label="FM spectrum showing carrier and multiple sideband pairs">
        <line x1="65" y1="165" x2="670" y2="165" stroke="#475569" strokeWidth="2"/>
        {[150,230,310,390,470,550].map((x,i)=><line key={x} x1={x} y1="165" x2={x} y2={i===2||i===3?45:105} stroke={i===2||i===3?"#3157C8":"#0F766E"} strokeWidth="3"/>)}
        <g fill="#334155" fontSize="13" textAnchor="middle"><text x="150" y="190">f_c−2f_m</text><text x="230" y="190">f_c−f_m</text><text x="310" y="35">Carrier</text><text x="390" y="190">f_c+f_m</text><text x="470" y="190">f_c+2f_m</text><text x="550" y="210">Frequency →</text></g>
      </svg>
      <figcaption>FM can contain several pairs of sidebands around the carrier. Their amplitudes depend on the modulation index.</figcaption>
    </figure>
  );
}

function FMLesson() {
  const lesson = frequencyModulationLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.learningObjectives.map((item, i) => <li key={i}><CheckCircle2 size={18}/>{item}</li>)}
        </ul>
      </section>

      {lesson.sections.map(section => (
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}
          {section.id === "working" && <FMGenerationDiagram/>}
          {section.id === "working" && <FMWaveformDiagram/>}
          {section.id === "mathematical" && <div className="formula-box"><div>FM signal: s(t) = A_c cos[2πf_c t + β sin(2πf_m t)]</div></div>}
          {section.id === "bandwidth" && <FMSpectrumDiagram/>}
          {section.formulas?.map((f,i)=><div className="formula-box" key={i}><div>{f}</div></div>)}
          {section.points && <ul>{section.points.map((p,i)=><li key={i}>{p}</li>)}</ul>}
          {section.table && <div className="responsive-table"><table><thead><tr>{section.table.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
          {("note" in section && typeof section.note === "string") && <div className="syllabus-notice"><strong>Important note</strong><p>{section.note}</p></div>}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Solved Numerical Problems</h2>
        {lesson.solvedExamples.map((ex,i)=><div className="example-box" key={i}><h3>{ex.title}</h3><p>{ex.problem}</p>{ex.steps.map((s,j)=><p key={j}>{s}</p>)}<p><strong>{ex.answer}</strong></p></div>)}
      </section>

      <section className="lesson-section">
        <h2>Practice Questions</h2>
        {lesson.practiceQuestions.map((q,i)=><details className="example-box" key={i}><summary>{i+1}. {q.question}</summary><p><strong>Answer:</strong> {q.answer}</p></details>)}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>{lesson.quickRevision.map((p,i)=><li key={i}>{p}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>{lesson.importantQuestions.map((q,i)=><li key={i}>{q}</li>)}</ol>
      </section>
    </>
  );
}
function DigitalConstellationDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 1: BPSK and QPSK constellation diagrams</div>
      <svg viewBox="0 0 700 300" role="img" aria-label="BPSK and QPSK constellation diagrams on I and Q axes">
        <g stroke="#CBD5E1" strokeWidth="1.5">
          <line x1="45" y1="145" x2="315" y2="145"/>
          <line x1="180" y1="25" x2="180" y2="265"/>
          <line x1="385" y1="145" x2="665" y2="145"/>
          <line x1="525" y1="25" x2="525" y2="265"/>
        </g>
        <g fill="#334155" fontSize="15" fontWeight="600">
          <text x="180" y="18" textAnchor="middle">BPSK</text>
          <text x="525" y="18" textAnchor="middle">QPSK</text>
        </g>
        <g fill="#3157C8" stroke="#FFFFFF" strokeWidth="2">
          <circle cx="90" cy="145" r="9"/><circle cx="270" cy="145" r="9"/>
          <circle cx="455" cy="75" r="9"/><circle cx="595" cy="75" r="9"/>
          <circle cx="455" cy="215" r="9"/><circle cx="595" cy="215" r="9"/>
        </g>
        <g fill="#64748B" fontSize="12">
          <text x="90" y="130" textAnchor="middle">0</text><text x="270" y="130" textAnchor="middle">1</text>
          <text x="180" y="285" textAnchor="middle">In-phase (I)</text>
          <text x="525" y="285" textAnchor="middle">In-phase (I)</text>
          <text x="300" y="140">I</text><text x="645" y="140">I</text>
          <text x="185" y="35">Q</text><text x="530" y="35">Q</text>
          <text x="455" y="60" textAnchor="middle">00</text>
          <text x="595" y="60" textAnchor="middle">01</text>
          <text x="455" y="240" textAnchor="middle">10</text>
          <text x="595" y="240" textAnchor="middle">11</text>
        </g>
      </svg>
      <figcaption>BPSK uses two phase states, while QPSK uses four constellation points. The displayed bit labels are illustrative.</figcaption>
    </figure>
  );
}

function QAMConstellationDiagram() {
  const points = [-3, -1, 1, 3];
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 2: 16-QAM constellation diagram</div>
      <svg viewBox="0 0 520 390" role="img" aria-label="16-QAM constellation with sixteen points arranged in a four by four grid">
        <line x1="55" y1="195" x2="465" y2="195" stroke="#94A3B8" strokeWidth="1.5"/>
        <line x1="260" y1="25" x2="260" y2="350" stroke="#94A3B8" strokeWidth="1.5"/>
        {points.map((q) => points.map((i) => (
          <circle key={`${i}-${q}`} cx={260 + i * 48} cy={195 - q * 42} r="7" fill="#3157C8" stroke="#FFFFFF" strokeWidth="1.5"/>
        )))}
        <g fill="#64748B" fontSize="12">
          <text x="470" y="210">I</text>
          <text x="270" y="20">Q</text>
          <text x="260" y="375" textAnchor="middle">In-phase and quadrature signal components</text>
        </g>
      </svg>
      <figcaption>16-QAM uses sixteen distinct amplitude and phase combinations. Each point represents four bits per symbol.</figcaption>
    </figure>
  );
}

function DigitalModulationLesson() {
  const lesson = digitalModulationLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.learningObjectives.map((item,i)=><li key={i}><CheckCircle2 size={18}/>{item}</li>)}
        </ul>
      </section>

      {lesson.sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}
          {section.id==="bpsk" && <DigitalConstellationDiagram/>}
          {section.id==="constellation" && <QAMConstellationDiagram/>}
          {section.formulas?.map((f,i)=><div className="formula-box" key={i}><div>{f}</div></div>)}
          {section.points && <ul>{section.points.map((p,i)=><li key={i}>{p}</li>)}</ul>}
          {section.table && <div className="responsive-table"><table><thead><tr>{section.table.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
          {("note" in section && typeof section.note === "string") && <div className="syllabus-notice"><strong>Important note</strong><p>{section.note}</p></div>}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Solved Numerical Problems</h2>
        {lesson.solvedExamples.map((ex,i)=><div className="example-box" key={i}><h3>{ex.title}</h3><p>{ex.problem}</p>{ex.steps.map((s,j)=><p key={j}>{s}</p>)}<p><strong>{ex.answer}</strong></p></div>)}
      </section>

      <section className="lesson-section">
        <h2>Practice Questions</h2>
        {lesson.practiceQuestions.map((q,i)=><details className="example-box" key={i}><summary>{i+1}. {q.question}</summary><p><strong>Answer:</strong> {q.answer}</p></details>)}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>{lesson.quickRevision.map((p,i)=><li key={i}>{p}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>{lesson.importantQuestions.map((q,i)=><li key={i}>{q}</li>)}</ol>
      </section>
    </>
  );
}
function CellularArchitectureDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 1: Basic cellular network architecture</div>
      <svg viewBox="0 0 700 270" role="img" aria-label="Mobile stations connect to base stations which connect to the cellular core network">
        <defs><marker id="cell-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#475569" strokeWidth="1.2"/></marker></defs>
        <rect x="220" y="15" width="260" height="55" rx="10" fill="#EFF6FF" stroke="#3157C8" strokeWidth="2"/>
        <text x="350" y="39" textAnchor="middle" fill="#1E3A8A" fontSize="17" fontWeight="600">Core Network</text>
        <text x="350" y="57" textAnchor="middle" fill="#475569" fontSize="12">Switching and network services</text>
        <path d="M350 70 V105 M125 105 H575 M125 105 V135 M350 105 V135 M575 105 V135" fill="none" stroke="#475569" strokeWidth="2" markerEnd="url(#cell-arr)"/>
        {[125,350,575].map((x,i)=><g key={x}><rect x={x-78} y="138" width="156" height="48" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/><text x={x} y="158" textAnchor="middle" fontSize="14" fontWeight="600" fill="#065F46">Base Station {i+1}</text><text x={x} y="175" textAnchor="middle" fontSize="11" fill="#475569">Radio access</text><path d={`M${x} 186 V207`} stroke="#475569" strokeWidth="1.6" strokeDasharray="4 3"/></g>)}
        {[125,350,575].map((x)=><g key={x}><rect x={x-57} y="211" width="114" height="42" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5"/><text x={x} y="237" textAnchor="middle" fontSize="13" fill="#5B21B6">Mobile users</text></g>)}
      </svg>
      <figcaption>Mobile devices connect through radio access stations to the wider cellular network.</figcaption>
    </figure>
  );
}

function CellularReuseDiagram() {
  const cells: [number, number, string][] = [
    [180,80,"A"],[250,80,"B"],[320,80,"C"],
    [145,140,"D"],[215,140,"E"],[285,140,"F"],[355,140,"G"],
    [180,200,"H"],[250,200,"I"],[320,200,"J"]
  ];
  const colors = ["#DBEAFE","#DCFCE7","#F3E8FF","#FEF3C7","#FCE7F3","#E0F2FE","#FEE2E2"];
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 2: Conceptual cellular layout and frequency groups</div>
      <svg viewBox="0 0 520 290" role="img" aria-label="Illustrative arrangement of neighbouring cellular regions with different frequency groups">
        {cells.map(([x,y,label],i)=>(
          <g key={label}>
            <path d={`M${x-35} ${y} l17 -30 h36 l17 30 l-17 30 h-36 z`} fill={colors[i%7]} stroke="#64748B" strokeWidth="1.4"/>
            <text x={x} y={y+5} textAnchor="middle" fill="#334155" fontSize="14" fontWeight="600">{label}</text>
          </g>
        ))}
      </svg>
      <figcaption>Illustrative cell arrangement. Actual frequency groups are assigned through network frequency planning.</figcaption>
    </figure>
  );
}

function HandoffDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 3: Handoff between neighbouring cells</div>
      <svg viewBox="0 0 700 240" role="img" aria-label="Mobile user moves from Cell A to Cell B and transfers its connection from Base Station A to Base Station B">
        <circle cx="210" cy="115" r="88" fill="#EFF6FF" stroke="#3157C8" strokeWidth="2"/>
        <circle cx="490" cy="115" r="88" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
        <g fill="#334155" fontSize="15" fontWeight="600" textAnchor="middle"><text x="210" y="45">Cell A</text><text x="490" y="45">Cell B</text></g>
        <g fill="#3157C8"><path d="M210 80 l-17 30 h34 z"/><path d="M490 80 l-17 30 h34 z"/></g>
        <g fill="#334155" fontSize="12" textAnchor="middle"><text x="210" y="128">Base Station A</text><text x="490" y="128">Base Station B</text></g>
        <path d="M250 180 Q350 220 450 180" fill="none" stroke="#D97706" strokeWidth="3" strokeDasharray="7 5"/>
        <path d="M440 174 l13 6 -12 8" fill="none" stroke="#D97706" strokeWidth="3"/>
        <rect x="316" y="183" width="70" height="35" rx="8" fill="#FFF7ED" stroke="#D97706"/>
        <text x="351" y="205" textAnchor="middle" fill="#92400E" fontSize="12">Mobile</text>
      </svg>
      <figcaption>As the mobile user moves into Cell B, the network transfers the connection to its base station.</figcaption>
    </figure>
  );
}

function CellularCommunicationLesson() {
  const lesson = cellularCommunicationLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.learningObjectives.map((item,i)=><li key={i}><CheckCircle2 size={18}/>{item}</li>)}
        </ul>
      </section>

      {lesson.sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}
          {section.id==="architecture" && <CellularArchitectureDiagram/>}
          {section.id==="cluster" && <CellularReuseDiagram/>}
          {section.id==="handoff" && <HandoffDiagram/>}
          {section.formulas?.map((f,i)=><div className="formula-box" key={i}><div>{f}</div></div>)}
          {section.points && <ul>{section.points.map((p,i)=><li key={i}>{p}</li>)}</ul>}
          {section.table && <div className="responsive-table"><table><thead><tr>{section.table.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
          {("note" in section && typeof section.note === "string") && <div className="syllabus-notice"><strong>Important note</strong><p>{section.note}</p></div>}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Solved Numerical Problems</h2>
        {lesson.solvedExamples.map((ex,i)=><div className="example-box" key={i}><h3>{ex.title}</h3><p>{ex.problem}</p>{ex.steps.map((s,j)=><p key={j}>{s}</p>)}<p><strong>{ex.answer}</strong></p></div>)}
      </section>

      <section className="lesson-section">
        <h2>Practice Questions</h2>
        {lesson.practiceQuestions.map((q,i)=><details className="example-box" key={i}><summary>{i+1}. {q.question}</summary><p><strong>Answer:</strong> {q.answer}</p></details>)}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>{lesson.quickRevision.map((p,i)=><li key={i}>{p}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>{lesson.importantQuestions.map((q,i)=><li key={i}>{q}</li>)}</ol>
      </section>
    </>
  );
}
function LTEArchitectureDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 1: Simplified LTE network architecture</div>
      <svg viewBox="0 0 760 390" role="img" aria-label="LTE architecture showing UE, eNodeB, EPC components and external packet network">
        <defs>
          <marker id="lte-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#64748B" strokeWidth="1.2"/></marker>
        </defs>
        <rect x="15" y="110" width="125" height="72" rx="9" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2"/>
        <text x="77" y="140" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="600">UE</text>
        <text x="77" y="160" textAnchor="middle" fill="#475569" fontSize="12">Mobile device</text>

        <rect x="180" y="110" width="135" height="72" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
        <text x="247" y="140" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="600">eNodeB</text>
        <text x="247" y="160" textAnchor="middle" fill="#475569" fontSize="12">Radio access</text>

        <rect x="355" y="35" width="150" height="65" rx="9" fill="#EFF6FF" stroke="#3157C8" strokeWidth="2"/>
        <text x="430" y="62" textAnchor="middle" fill="#1E40AF" fontSize="15" fontWeight="600">MME</text>
        <text x="430" y="81" textAnchor="middle" fill="#475569" fontSize="11">Control plane</text>

        <rect x="355" y="145" width="150" height="65" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
        <text x="430" y="172" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="600">Serving Gateway</text>
        <text x="430" y="191" textAnchor="middle" fill="#475569" fontSize="11">User plane</text>

        <rect x="555" y="145" width="150" height="65" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
        <text x="630" y="172" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="600">PDN Gateway</text>
        <text x="630" y="191" textAnchor="middle" fill="#475569" fontSize="11">External connectivity</text>

        <rect x="555" y="270" width="150" height="55" rx="9" fill="#FFF7ED" stroke="#D97706" strokeWidth="2"/>
        <text x="630" y="293" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="600">Internet / PDN</text>
        <text x="630" y="311" textAnchor="middle" fill="#475569" fontSize="11">External network</text>

        <rect x="355" y="270" width="150" height="55" rx="9" fill="#FDF2F8" stroke="#DB2777" strokeWidth="2"/>
        <text x="430" y="293" textAnchor="middle" fill="#9D174D" fontSize="15" fontWeight="600">HSS / PCRF</text>
        <text x="430" y="311" textAnchor="middle" fill="#475569" fontSize="11">Subscriber / policy</text>

        <g fill="none" stroke="#64748B" strokeWidth="2" markerEnd="url(#lte-arrow)">
          <path d="M140 146 H180"/>
          <path d="M315 125 L355 68"/>
          <path d="M315 158 H355"/>
          <path d="M505 178 H555"/>
          <path d="M630 210 V270"/>
          <path d="M430 210 V270"/>
        </g>
        <g fill="#64748B" fontSize="11">
          <text x="158" y="132" textAnchor="middle">Uu</text>
          <text x="337" y="91" textAnchor="middle">S1-MME</text>
          <text x="335" y="148" textAnchor="middle">S1-U</text>
          <text x="530" y="164" textAnchor="middle">S5/S8</text>
        </g>
        <text x="380" y="365" textAnchor="middle" fill="#64748B" fontSize="12">Simplified logical view; not all EPC interfaces are shown.</text>
      </svg>
      <figcaption>The UE connects through the eNodeB to the EPC. Control signalling and user-data forwarding use separate logical paths.</figcaption>
    </figure>
  );
}

function LTEPlanesDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 2: Control plane and user plane</div>
      <svg viewBox="0 0 700 270" role="img" aria-label="Separate LTE control-plane and user-plane paths">
        <g fontSize="14" fontWeight="600" textAnchor="middle">
          <text x="350" y="25" fill="#334155">LTE communication paths</text>
        </g>
        <g>
          <rect x="25" y="55" width="110" height="55" rx="8" fill="#F5F3FF" stroke="#7C3AED"/>
          <rect x="295" y="55" width="110" height="55" rx="8" fill="#EFF6FF" stroke="#3157C8"/>
          <rect x="565" y="55" width="110" height="55" rx="8" fill="#EFF6FF" stroke="#3157C8"/>
          <text x="80" y="88" textAnchor="middle" fill="#5B21B6" fontSize="14">UE</text>
          <text x="350" y="88" textAnchor="middle" fill="#1E40AF" fontSize="14">eNodeB</text>
          <text x="620" y="88" textAnchor="middle" fill="#1E40AF" fontSize="14">MME</text>
          <path d="M135 82 H295 M405 82 H565" stroke="#3157C8" strokeWidth="3" fill="none"/>
          <text x="350" y="48" textAnchor="middle" fill="#3157C8" fontSize="13" fontWeight="600">CONTROL PLANE</text>
          <text x="215" y="72" textAnchor="middle" fill="#64748B" fontSize="11">Signalling</text>
          <text x="485" y="72" textAnchor="middle" fill="#64748B" fontSize="11">S1-MME</text>
        </g>
        <g>
          <rect x="25" y="165" width="110" height="55" rx="8" fill="#F5F3FF" stroke="#7C3AED"/>
          <rect x="225" y="165" width="110" height="55" rx="8" fill="#ECFDF5" stroke="#059669"/>
          <rect x="425" y="165" width="110" height="55" rx="8" fill="#ECFDF5" stroke="#059669"/>
          <rect x="565" y="165" width="110" height="55" rx="8" fill="#FFF7ED" stroke="#D97706"/>
          <g fill="#334155" fontSize="13" textAnchor="middle"><text x="80" y="198">UE</text><text x="280" y="198">eNodeB</text><text x="480" y="198">SGW / PGW</text><text x="620" y="198">Internet</text></g>
          <path d="M135 192 H225 M335 192 H425 M535 192 H565" stroke="#059669" strokeWidth="3" fill="none"/>
          <text x="350" y="151" textAnchor="middle" fill="#059669" fontSize="13" fontWeight="600">USER PLANE</text>
          <text x="180" y="181" textAnchor="middle" fill="#64748B" fontSize="11">Radio data</text>
          <text x="380" y="181" textAnchor="middle" fill="#64748B" fontSize="11">S1-U</text>
        </g>
        <text x="350" y="252" textAnchor="middle" fill="#64748B" fontSize="12">Signalling manages the connection; user-plane paths carry application packets.</text>
      </svg>
      <figcaption>Control-plane signalling and user-plane data are handled through different logical paths.</figcaption>
    </figure>
  );
}

function LTEDataFlowDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 3: Simplified LTE user-data flow</div>
      <svg viewBox="0 0 700 190" role="img" aria-label="User data flows from UE through eNodeB, Serving Gateway and PDN Gateway to the internet">
        {[
          {x:15,label:"UE",sub:"Mobile"},
          {x:185,label:"eNodeB",sub:"Radio access"},
          {x:355,label:"SGW",sub:"Packet forwarding"},
          {x:525,label:"PGW",sub:"External gateway"}
        ].map((item)=>(
          <g key={item.label}>
            <rect x={item.x} y="55" width="135" height="65" rx="9" fill="#EFF6FF" stroke="#3157C8" strokeWidth="1.7"/>
            <text x={item.x+67} y="83" textAnchor="middle" fill="#1E40AF" fontSize="15" fontWeight="600">{item.label}</text>
            <text x={item.x+67} y="103" textAnchor="middle" fill="#475569" fontSize="11">{item.sub}</text>
          </g>
        ))}
        <g stroke="#059669" strokeWidth="2.5" fill="none">
          <path d="M150 87 H180 l-8 -6 m8 6 l-8 6"/>
          <path d="M320 87 H350 l-8 -6 m8 6 l-8 6"/>
          <path d="M490 87 H520 l-8 -6 m8 6 l-8 6"/>
        </g>
        <path d="M660 87 H680" stroke="#D97706" strokeWidth="2.5"/>
        <text x="350" y="150" textAnchor="middle" fill="#64748B" fontSize="12">Application packets are forwarded through the established user-plane path.</text>
        <text x="660" y="75" textAnchor="middle" fill="#92400E" fontSize="11">PDN</text>
      </svg>
      <figcaption>Illustrative downlink or uplink packet path through the LTE user-plane gateways.</figcaption>
    </figure>
  );
}

function LTEArchitectureLesson() {
  const lesson = lteArchitectureLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.learningObjectives.map((item,i)=><li key={i}><CheckCircle2 size={18}/>{item}</li>)}
        </ul>
      </section>

      {lesson.sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}
          {section.id==="architecture" && <LTEArchitectureDiagram/>}
          {section.id==="planes" && <LTEPlanesDiagram/>}
          {section.id==="data-flow" && <LTEDataFlowDiagram/>}
          {section.points && <ul>{section.points.map((p,i)=><li key={i}>{p}</li>)}</ul>}
          {section.table && <div className="responsive-table"><table><thead><tr>{section.table.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
          {("note" in section && typeof section.note === "string") && <div className="syllabus-notice"><strong>Important note</strong><p>{section.note}</p></div>}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.solvedExamples.map((ex,i)=><div className="example-box" key={i}><h3>{ex.title}</h3><p>{ex.problem}</p>{ex.steps.map((s,j)=><p key={j}>{s}</p>)}<p><strong>{ex.answer}</strong></p></div>)}
      </section>

      <section className="lesson-section">
        <h2>Practice Questions</h2>
        {lesson.practiceQuestions.map((q,i)=><details className="example-box" key={i}><summary>{i+1}. {q.question}</summary><p><strong>Answer:</strong> {q.answer}</p></details>)}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>{lesson.quickRevision.map((p,i)=><li key={i}>{p}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>{lesson.importantQuestions.map((q,i)=><li key={i}>{q}</li>)}</ol>
      </section>
    </>
  );
}
function FiveGArchitectureDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 1: Simplified 5G system architecture</div>
      <svg viewBox="0 0 760 390" role="img" aria-label="5G system architecture showing UE, gNodeB, AMF, SMF, UPF and data network">
        <defs>
          <marker id="fiveg-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#64748B" strokeWidth="1.2"/></marker>
        </defs>
        <rect x="18" y="135" width="115" height="70" rx="9" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2"/>
        <text x="75" y="165" textAnchor="middle" fill="#5B21B6" fontSize="16" fontWeight="600">UE</text>
        <text x="75" y="185" textAnchor="middle" fill="#475569" fontSize="12">5G device</text>

        <rect x="175" y="135" width="130" height="70" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
        <text x="240" y="165" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="600">gNodeB</text>
        <text x="240" y="185" textAnchor="middle" fill="#475569" fontSize="12">NG-RAN</text>

        <rect x="365" y="35" width="145" height="65" rx="9" fill="#EFF6FF" stroke="#3157C8" strokeWidth="2"/>
        <text x="437" y="62" textAnchor="middle" fill="#1E40AF" fontSize="16" fontWeight="600">AMF</text>
        <text x="437" y="81" textAnchor="middle" fill="#475569" fontSize="11">Access / mobility</text>

        <rect x="365" y="145" width="145" height="65" rx="9" fill="#EFF6FF" stroke="#3157C8" strokeWidth="2"/>
        <text x="437" y="172" textAnchor="middle" fill="#1E40AF" fontSize="16" fontWeight="600">SMF</text>
        <text x="437" y="191" textAnchor="middle" fill="#475569" fontSize="11">Session management</text>

        <rect x="365" y="255" width="145" height="65" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
        <text x="437" y="282" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="600">UPF</text>
        <text x="437" y="301" textAnchor="middle" fill="#475569" fontSize="11">User-plane forwarding</text>

        <rect x="570" y="255" width="165" height="65" rx="9" fill="#FFF7ED" stroke="#D97706" strokeWidth="2"/>
        <text x="652" y="282" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="600">Data Network</text>
        <text x="652" y="301" textAnchor="middle" fill="#475569" fontSize="11">Internet / services</text>

        <rect x="570" y="35" width="165" height="65" rx="9" fill="#FDF2F8" stroke="#DB2777" strokeWidth="2"/>
        <text x="652" y="62" textAnchor="middle" fill="#9D174D" fontSize="15" fontWeight="600">UDM / AUSF</text>
        <text x="652" y="81" textAnchor="middle" fill="#475569" fontSize="11">Subscriber / security</text>

        <g fill="none" stroke="#64748B" strokeWidth="2" markerEnd="url(#fiveg-arrow)">
          <path d="M133 170 H175"/>
          <path d="M305 150 L365 68"/>
          <path d="M305 170 H365"/>
          <path d="M437 210 V255"/>
          <path d="M510 287 H570"/>
          <path d="M510 68 H570"/>
        </g>
        <g fill="#64748B" fontSize="11">
          <text x="154" y="156" textAnchor="middle">NR</text>
          <text x="333" y="95" textAnchor="middle">NG-C</text>
          <text x="335" y="158" textAnchor="middle">Session control</text>
          <text x="535" y="273" textAnchor="middle">N6</text>
        </g>
        <text x="380" y="360" textAnchor="middle" fill="#64748B" fontSize="12">Simplified logical view; several additional 5G Core functions are omitted.</text>
      </svg>
      <figcaption>The gNodeB connects the UE to the 5G Core. The AMF and SMF handle control functions, while the UPF forwards user data.</figcaption>
    </figure>
  );
}

function FiveGServiceDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 2: Three major 5G service categories</div>
      <svg viewBox="0 0 700 250" role="img" aria-label="Three 5G service categories: eMBB, URLLC and mMTC">
        <g>
          <rect x="20" y="45" width="200" height="155" rx="12" fill="#EFF6FF" stroke="#3157C8" strokeWidth="2"/>
          <text x="120" y="82" textAnchor="middle" fill="#1E40AF" fontSize="21" fontWeight="700">eMBB</text>
          <text x="120" y="110" textAnchor="middle" fill="#334155" fontSize="14">High data rates</text>
          <text x="120" y="137" textAnchor="middle" fill="#475569" fontSize="12">Broadband streaming</text>
          <text x="120" y="157" textAnchor="middle" fill="#475569" fontSize="12">High-speed internet</text>
          <text x="120" y="177" textAnchor="middle" fill="#475569" fontSize="12">Immersive media</text>
        </g>
        <g>
          <rect x="250" y="45" width="200" height="155" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
          <text x="350" y="82" textAnchor="middle" fill="#065F46" fontSize="21" fontWeight="700">URLLC</text>
          <text x="350" y="110" textAnchor="middle" fill="#334155" fontSize="14">Low latency</text>
          <text x="350" y="137" textAnchor="middle" fill="#475569" fontSize="12">Industrial control</text>
          <text x="350" y="157" textAnchor="middle" fill="#475569" fontSize="12">Automation</text>
          <text x="350" y="177" textAnchor="middle" fill="#475569" fontSize="12">Critical communication</text>
        </g>
        <g>
          <rect x="480" y="45" width="200" height="155" rx="12" fill="#FFF7ED" stroke="#D97706" strokeWidth="2"/>
          <text x="580" y="82" textAnchor="middle" fill="#92400E" fontSize="21" fontWeight="700">mMTC</text>
          <text x="580" y="110" textAnchor="middle" fill="#334155" fontSize="14">Massive connectivity</text>
          <text x="580" y="137" textAnchor="middle" fill="#475569" fontSize="12">Smart meters</text>
          <text x="580" y="157" textAnchor="middle" fill="#475569" fontSize="12">Sensor networks</text>
          <text x="580" y="177" textAnchor="middle" fill="#475569" fontSize="12">IoT devices</text>
        </g>
        <text x="350" y="230" textAnchor="middle" fill="#64748B" fontSize="12">Each category addresses a different communication requirement.</text>
      </svg>
      <figcaption>eMBB prioritises throughput, URLLC prioritises reliability and latency, and mMTC supports large-scale device connectivity.</figcaption>
    </figure>
  );
}

function FiveGDataFlowDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 3: Simplified 5G user-data path</div>
      <svg viewBox="0 0 700 185" role="img" aria-label="5G data path from UE through gNodeB and UPF to data network">
        {[
          {x:12,label:"UE",sub:"Device"},
          {x:185,label:"gNodeB",sub:"Radio access"},
          {x:365,label:"UPF",sub:"Packet forwarding"},
          {x:545,label:"Data network",sub:"Internet / services"}
        ].map(item=>(
          <g key={item.label}>
            <rect x={item.x} y="48" width="140" height="68" rx="9" fill="#EFF6FF" stroke="#3157C8" strokeWidth="1.7"/>
            <text x={item.x+70} y="77" textAnchor="middle" fill="#1E40AF" fontSize="15" fontWeight="600">{item.label}</text>
            <text x={item.x+70} y="98" textAnchor="middle" fill="#475569" fontSize="11">{item.sub}</text>
          </g>
        ))}
        <g stroke="#059669" strokeWidth="2.5" fill="none">
          <path d="M152 82 H180 l-7 -6 m7 6 l-7 6"/>
          <path d="M325 82 H360 l-7 -6 m7 6 l-7 6"/>
          <path d="M505 82 H540 l-7 -6 m7 6 l-7 6"/>
        </g>
        <text x="350" y="150" textAnchor="middle" fill="#64748B" fontSize="12">The SMF configures the session and user-plane path; the UPF forwards packets.</text>
      </svg>
      <figcaption>This simplified path shows user data forwarding. Control-plane signalling is handled separately by 5G Core functions.</figcaption>
    </figure>
  );
}

function FiveGArchitectureLesson() {
  const lesson = fiveGArchitectureLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item,i)=><li key={i}><CheckCircle2 size={18}/>{item}</li>)}
        </ul>
      </section>

      {lesson.sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}
          {section.id==="service-categories" && <FiveGServiceDiagram/>}
          {section.id==="core" && <FiveGArchitectureDiagram/>}
          {section.id==="data-flow" && <FiveGDataFlowDiagram/>}
          {section.points && <ul>{section.points.map((p,i)=><li key={i}>{p}</li>)}</ul>}
          {section.table && <div className="responsive-table"><table><thead><tr>{section.table.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
          {("note" in section && typeof section.note === "string") && <div className="syllabus-notice"><strong>Important note</strong><p>{section.note}</p></div>}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.solvedExamples.map((ex,i)=>(
          <div className="example-box" key={i}>
            <h3>{ex.title}</h3>
            <p>{ex.problem}</p>
            {ex.steps.map((s,j)=><p key={j}>{s}</p>)}
            <p><strong>{ex.answer}</strong></p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Practice Questions</h2>
        {lesson.practiceQuestions.map((q,i)=>(
          <details className="example-box" key={i}>
            <summary>{i+1}. {q.question}</summary>
            <p><strong>Answer:</strong> {q.answer}</p>
          </details>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>{lesson.quickRevision.map((p,i)=><li key={i}>{p}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>{lesson.importantQuestions.map((q,i)=><li key={i}>{q}</li>)}</ol>
      </section>
    </>
  );
}
function SixGArchitectureDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 1: Conceptual 6G ecosystem</div>
      <svg viewBox="0 0 720 360" role="img" aria-label="Conceptual 6G ecosystem connecting devices, terrestrial networks, satellites, AI, sensing and cloud">
        <defs>
          <marker id="sixg-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#64748B" strokeWidth="1.2"/></marker>
        </defs>
        <rect x="270" y="125" width="180" height="90" rx="14" fill="#EFF6FF" stroke="#3157C8" strokeWidth="2.5"/>
        <text x="360" y="163" textAnchor="middle" fill="#1E40AF" fontSize="22" fontWeight="700">6G Network</text>
        <text x="360" y="188" textAnchor="middle" fill="#475569" fontSize="13">Intelligent connectivity</text>

        <rect x="20" y="30" width="180" height="65" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.8"/>
        <text x="110" y="57" textAnchor="middle" fill="#5B21B6" fontSize="15" fontWeight="600">Connected devices</text>
        <text x="110" y="77" textAnchor="middle" fill="#475569" fontSize="12">Sensors / machines</text>

        <rect x="520" y="30" width="180" height="65" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8"/>
        <text x="610" y="57" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="600">Satellite systems</text>
        <text x="610" y="77" textAnchor="middle" fill="#475569" fontSize="12">Non-terrestrial links</text>

        <rect x="20" y="255" width="180" height="65" rx="10" fill="#FFF7ED" stroke="#D97706" strokeWidth="1.8"/>
        <text x="110" y="282" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="600">AI and computing</text>
        <text x="110" y="302" textAnchor="middle" fill="#475569" fontSize="12">Edge / cloud</text>

        <rect x="520" y="255" width="180" height="65" rx="10" fill="#FDF2F8" stroke="#DB2777" strokeWidth="1.8"/>
        <text x="610" y="282" textAnchor="middle" fill="#9D174D" fontSize="15" fontWeight="600">Sensing systems</text>
        <text x="610" y="302" textAnchor="middle" fill="#475569" fontSize="12">Environment / objects</text>

        <g stroke="#64748B" strokeWidth="2" fill="none" markerEnd="url(#sixg-arrow)">
          <path d="M200 80 L270 140"/>
          <path d="M520 80 L450 140"/>
          <path d="M200 285 L270 205"/>
          <path d="M520 285 L450 205"/>
        </g>
        <text x="360" y="345" textAnchor="middle" fill="#64748B" fontSize="12">Conceptual research ecosystem; not a standardised 6G network architecture.</text>
      </svg>
      <figcaption>6G research explores the integration of communication, computing, sensing, AI and multiple connectivity layers.</figcaption>
    </figure>
  );
}

function SixGArchitectureLesson() {
  const lesson = sixGNetworksLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item,i)=><li key={i}><CheckCircle2 size={18}/>{item}</li>)}
        </ul>
      </section>

      {lesson.sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}
          {section.id==="vision" && <SixGArchitectureDiagram/>}
          {section.points && <ul>{section.points.map((p,i)=><li key={i}>{p}</li>)}</ul>}
          {section.table && <div className="responsive-table"><table><thead><tr>{section.table.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
          {("note" in section && typeof section.note === "string") && <div className="syllabus-notice"><strong>Important note</strong><p>{section.note}</p></div>}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.solvedExamples.map((ex,i)=>(
          <div className="example-box" key={i}>
            <h3>{ex.title}</h3>
            <p>{ex.problem}</p>
            {ex.steps.map((s,j)=><p key={j}>{s}</p>)}
            <p><strong>{ex.answer}</strong></p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Practice Questions</h2>
        {lesson.practiceQuestions.map((q,i)=>(
          <details className="example-box" key={i}>
            <summary>{i+1}. {q.question}</summary>
            <p><strong>Answer:</strong> {q.answer}</p>
          </details>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>{lesson.quickRevision.map((p,i)=><li key={i}>{p}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>{lesson.importantQuestions.map((q,i)=><li key={i}>{q}</li>)}</ol>
      </section>
    </>
  );
}
function ElectromagneticWaveDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 1: Electric and magnetic fields in an electromagnetic wave</div>
      <svg viewBox="0 0 700 330" role="img" aria-label="Electromagnetic wave showing perpendicular electric and magnetic fields and propagation direction">
        <defs>
          <marker id="em-wave-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#64748B" strokeWidth="1.2"/></marker>
        </defs>
        <path d="M55 165 H650" stroke="#64748B" strokeWidth="1.8" markerEnd="url(#em-wave-arrow)"/>
        <text x="650" y="150" textAnchor="end" fill="#475569" fontSize="12">Propagation direction</text>
        <path d="M65 165 C95 165 105 75 145 75 S195 255 235 255 S285 75 325 75 S375 255 415 255 S465 75 505 75 S555 255 595 255 S625 165 640 165"
          fill="none" stroke="#3157C8" strokeWidth="3"/>
        <path d="M65 165 C95 165 105 115 145 115 S195 215 235 215 S285 115 325 115 S375 215 415 215 S465 115 505 115 S555 215 595 215 S625 165 640 165"
          fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="6 4"/>
        <path d="M80 165 V75" stroke="#3157C8" strokeWidth="1.5"/>
        <text x="92" y="88" fill="#3157C8" fontSize="13" fontWeight="600">E field</text>
        <text x="92" y="105" fill="#3157C8" fontSize="11">Electric</text>
        <text x="500" y="130" fill="#059669" fontSize="13" fontWeight="600">H field</text>
        <text x="500" y="146" fill="#059669" fontSize="11">Magnetic</text>
        <text x="350" y="300" textAnchor="middle" fill="#64748B" fontSize="12">Schematic representation of mutually perpendicular field components.</text>
      </svg>
      <figcaption>In a uniform plane electromagnetic wave, the electric field, magnetic field and propagation direction are mutually perpendicular. The curves are schematic, not a scale-accurate three-dimensional plot.</figcaption>
    </figure>
  );
}

function WavePropagationModesDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 2: Three basic radio-wave propagation modes</div>
      <svg viewBox="0 0 720 370" role="img" aria-label="Ground-wave, sky-wave and space-wave propagation paths between antennas and the Earth">
        <path d="M20 285 Q360 270 700 285" fill="none" stroke="#64748B" strokeWidth="3"/>
        <text x="650" y="310" fill="#64748B" fontSize="12">Earth surface</text>
        <path d="M90 285 V205 M90 205 L75 230 M90 205 L105 230" stroke="#3157C8" strokeWidth="2.5" fill="none"/>
        <path d="M625 285 V205 M625 205 L610 230 M625 205 L640 230" stroke="#3157C8" strokeWidth="2.5" fill="none"/>
        <text x="90" y="195" textAnchor="middle" fill="#3157C8" fontSize="12">Transmitter</text>
        <text x="625" y="195" textAnchor="middle" fill="#3157C8" fontSize="12">Receiver</text>

        <path d="M100 265 Q350 225 615 265" stroke="#059669" strokeWidth="3" fill="none"/>
        <text x="350" y="250" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="600">Ground wave</text>

        <path d="M100 205 Q350 345 615 205" stroke="#D97706" strokeWidth="2.7" fill="none" strokeDasharray="7 5"/>
        <text x="350" y="340" textAnchor="middle" fill="#92400E" fontSize="12">Illustrative lower path</text>

        <path d="M100 205 Q350 -35 615 205" stroke="#7C3AED" strokeWidth="3" fill="none"/>
        <path d="M280 82 Q350 25 420 82" stroke="#7C3AED" strokeWidth="1.5" fill="none" strokeDasharray="4 4"/>
        <text x="350" y="45" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="600">Ionosphere</text>
        <text x="350" y="115" textAnchor="middle" fill="#5B21B6" fontSize="13" fontWeight="600">Sky wave</text>

        <path d="M100 205 L615 205" stroke="#D97706" strokeWidth="2.5" fill="none" strokeDasharray="5 4"/>
        <text x="350" y="190" textAnchor="middle" fill="#92400E" fontSize="12">Space-wave line-of-sight path (schematic)</text>
      </svg>
      <figcaption>Conceptual illustration of ground, sky and space propagation. Actual paths depend on frequency, antenna height, terrain and atmospheric conditions.</figcaption>
    </figure>
  );
}

function WaveInteractionDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 3: Common wave interaction mechanisms</div>
      <svg viewBox="0 0 720 330" role="img" aria-label="Schematic examples of reflection, refraction, diffraction and scattering">
        <g transform="translate(10 10)">
          <rect x="0" y="0" width="335" height="145" rx="9" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="15" y="23" fill="#334155" fontSize="14" fontWeight="600">Reflection</text>
          <path d="M30 115 L155 115 L155 45" stroke="#64748B" strokeWidth="3" fill="none"/>
          <path d="M55 35 L155 115 L255 35" stroke="#3157C8" strokeWidth="2.5" fill="none"/>
          <text x="90" y="58" fill="#3157C8" fontSize="11">Incident</text>
          <text x="210" y="58" fill="#3157C8" fontSize="11">Reflected</text>
          <path d="M155 115 V28" stroke="#94A3B8" strokeDasharray="4 3"/>
          <text x="165" y="45" fill="#64748B" fontSize="10">Normal</text>
        </g>
        <g transform="translate(375 10)">
          <rect x="0" y="0" width="335" height="145" rx="9" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="15" y="23" fill="#334155" fontSize="14" fontWeight="600">Refraction</text>
          <path d="M15 75 H320" stroke="#64748B" strokeWidth="2"/>
          <path d="M170 30 V130" stroke="#94A3B8" strokeDasharray="4 3"/>
          <path d="M80 35 L170 75 L225 130" stroke="#059669" strokeWidth="2.7" fill="none"/>
          <text x="15" y="65" fill="#64748B" fontSize="11">Medium 1</text>
          <text x="15" y="100" fill="#64748B" fontSize="11">Medium 2</text>
        </g>
        <g transform="translate(10 175)">
          <rect x="0" y="0" width="335" height="145" rx="9" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="15" y="23" fill="#334155" fontSize="14" fontWeight="600">Diffraction</text>
          <rect x="155" y="45" width="25" height="70" fill="#94A3B8"/>
          <path d="M25 80 H155 M180 80 Q220 25 275 40 M180 80 Q220 135 275 120" stroke="#7C3AED" strokeWidth="2.5" fill="none"/>
          <text x="25" y="65" fill="#64748B" fontSize="11">Incoming wave</text>
          <text x="220" y="25" fill="#64748B" fontSize="11">Bending around edge</text>
        </g>
        <g transform="translate(375 175)">
          <rect x="0" y="0" width="335" height="145" rx="9" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="15" y="23" fill="#334155" fontSize="14" fontWeight="600">Scattering</text>
          <circle cx="165" cy="80" r="16" fill="#94A3B8"/>
          <path d="M25 80 H145 M165 64 L165 35 M181 80 L260 45 M180 95 L270 125 M149 67 L90 35 M149 94 L90 130"
            stroke="#D97706" strokeWidth="2.4" fill="none"/>
          <text x="20" y="60" fill="#64748B" fontSize="11">Incoming wave</text>
          <text x="195" y="85" fill="#64748B" fontSize="11">Redirected energy</text>
        </g>
      </svg>
      <figcaption>Simplified diagrams of reflection, refraction, diffraction and scattering. They illustrate the mechanisms rather than exact field distributions.</figcaption>
    </figure>
  );
}

function ElectromagneticWavePropagationLesson() {
  const lesson = electromagneticWavePropagationLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item,i)=><li key={i}><CheckCircle2 size={18}/>{item}</li>)}
        </ul>
      </section>

      {lesson.sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}
          {section.id==="fundamentals" && <ElectromagneticWaveDiagram/>}
          {section.id==="propagation-modes" && <WavePropagationModesDiagram/>}
          {section.id==="reflection" && <WaveInteractionDiagram/>}
          {section.points && <ul>{section.points.map((p,i)=><li key={i}>{p}</li>)}</ul>}
          {section.formulas && section.formulas.map((f,i)=>(
            <div className="formula-box" key={i}>
              <strong>{f.name}</strong>
              <div className="formula-math" dangerouslySetInnerHTML={{ __html: katex.renderToString(f.expression, { displayMode: true, throwOnError: false }) }} />
              <small>{f.explanation}</small>
            </div>
          ))}
          {section.table && <div className="responsive-table"><table><thead><tr>{section.table.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
          {("note" in section && typeof section.note === "string") && <div className="syllabus-notice"><strong>Important note</strong><p>{section.note}</p></div>}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.solvedExamples.map((ex,i)=>(
          <div className="example-box" key={i}>
            <h3>{ex.title}</h3>
            <p>{ex.problem}</p>
            {ex.steps.map((s,j)=><p key={j}>{s}</p>)}
            <p><strong>{ex.answer}</strong></p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Practice Questions</h2>
        {lesson.practiceQuestions.map((q,i)=>(
          <details className="example-box" key={i}>
            <summary>{i+1}. {q.question}</summary>
            <p><strong>Answer:</strong> {q.answer}</p>
          </details>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>{lesson.quickRevision.map((p,i)=><li key={i}>{p}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>{lesson.importantQuestions.map((q,i)=><li key={i}>{q}</li>)}</ol>
      </section>
    </>
  );
}
function AntennaRadiationPatternDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 1: Conceptual antenna radiation patterns</div>
      <svg viewBox="0 0 720 285" role="img" aria-label="Comparison of isotropic reference, omnidirectional and directional antenna radiation patterns">
        <g transform="translate(120 130)">
          <circle cx="0" cy="0" r="65" fill="none" stroke="#3157C8" strokeWidth="2.5"/>
          <circle cx="0" cy="0" r="4" fill="#3157C8"/>
          <text x="0" y="95" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="600">Isotropic</text>
          <text x="0" y="114" textAnchor="middle" fill="#64748B" fontSize="11">Equal in all directions</text>
        </g>
        <g transform="translate(360 130)">
          <ellipse cx="0" cy="0" rx="88" ry="48" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5"/>
          <path d="M-88 0 H88 M0 -48 V48" stroke="#059669" strokeWidth="1" strokeDasharray="4 4"/>
          <circle cx="0" cy="0" r="4" fill="#059669"/>
          <text x="0" y="95" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="600">Omnidirectional</text>
          <text x="0" y="114" textAnchor="middle" fill="#64748B" fontSize="11">Approximately uniform in one plane</text>
        </g>
        <g transform="translate(600 130)">
          <path d="M0 0 C20 -12 30 -43 92 -58 C70 -25 70 25 92 58 C30 43 20 12 0 0Z" fill="#FFF7ED" stroke="#D97706" strokeWidth="2.5"/>
          <path d="M0 0 H95" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 3"/>
          <circle cx="0" cy="0" r="4" fill="#D97706"/>
          <text x="0" y="95" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="600">Directional</text>
          <text x="0" y="114" textAnchor="middle" fill="#64748B" fontSize="11">Concentrated in selected directions</text>
        </g>
        <text x="360" y="270" textAnchor="middle" fill="#64748B" fontSize="12">Conceptual comparison; not measured radiation data.</text>
      </svg>
      <figcaption>Radiation patterns describe how an antenna distributes energy with direction. The shapes shown are simplified illustrations.</figcaption>
    </figure>
  );
}

function AntennaPolarizationDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 2: Common antenna polarization types</div>
      <svg viewBox="0 0 720 255" role="img" aria-label="Vertical linear, horizontal linear and circular polarization illustrations">
        <g transform="translate(120 105)">
          <path d="M0 -55 V55 M-9 -42 L0 -55 L9 -42 M-9 42 L0 55 L9 42" fill="none" stroke="#3157C8" strokeWidth="3"/>
          <circle cx="0" cy="0" r="3" fill="#3157C8"/>
          <text x="0" y="92" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="600">Vertical linear</text>
          <text x="0" y="110" textAnchor="middle" fill="#64748B" fontSize="11">Electric field is vertical</text>
        </g>
        <g transform="translate(360 105)">
          <path d="M-60 0 H60 M-47 -9 L-60 0 L-47 9 M47 -9 L60 0 L47 9" fill="none" stroke="#059669" strokeWidth="3"/>
          <circle cx="0" cy="0" r="3" fill="#059669"/>
          <text x="0" y="92" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="600">Horizontal linear</text>
          <text x="0" y="110" textAnchor="middle" fill="#64748B" fontSize="11">Electric field is horizontal</text>
        </g>
        <g transform="translate(600 105)">
          <circle cx="0" cy="0" r="48" fill="none" stroke="#7C3AED" strokeWidth="2.5"/>
          <path d="M0 -48 L-7 -35 L7 -35Z" fill="#7C3AED"/>
          <path d="M0 0 L35 -35" stroke="#7C3AED" strokeWidth="2"/>
          <text x="0" y="92" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="600">Circular</text>
          <text x="0" y="110" textAnchor="middle" fill="#64748B" fontSize="11">Electric-field tip traces a circle</text>
        </g>
        <text x="360" y="245" textAnchor="middle" fill="#64748B" fontSize="12">Elliptical polarization is the general case when field components have unequal magnitudes or other phase relationships.</text>
      </svg>
      <figcaption>Polarization is determined by the behaviour of the electric-field vector in a specified direction.</figcaption>
    </figure>
  );
}

function AntennaParameterDiagram() {
  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Figure 3: Main-lobe beamwidth and radiation pattern features</div>
      <svg viewBox="0 0 700 320" role="img" aria-label="Antenna radiation pattern with main lobe, side lobes, back lobe and half-power beamwidth">
        <g transform="translate(350 165)">
          <circle cx="0" cy="0" r="105" fill="none" stroke="#CBD5E1" strokeDasharray="4 5"/>
          <circle cx="0" cy="0" r="70" fill="none" stroke="#E2E8F0" strokeDasharray="4 5"/>
          <path d="M0 0 C-28 -30 -38 -75 -20 -115 C-8 -140 8 -140 20 -115 C38 -75 28 -30 0 0Z" fill="#DBEAFE" stroke="#3157C8" strokeWidth="2.5"/>
          <path d="M0 0 C-20 10 -50 25 -65 10 C-76 -2 -65 -17 -45 -18 C-25 -16 -10 -5 0 0Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
          <path d="M0 0 C20 10 50 25 65 10 C76 -2 65 -17 45 -18 C25 -16 10 -5 0 0Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2"/>
          <path d="M0 0 C-8 15 -15 42 0 55 C15 42 8 15 0 0Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.8"/>
          <path d="M-18 -90 A92 92 0 0 1 18 -90" fill="none" stroke="#D97706" strokeWidth="2.5"/>
          <path d="M-18 -90 L-28 -82 M18 -90 L28 -82" stroke="#D97706" strokeWidth="2"/>
          <text x="0" y="-155" textAnchor="middle" fill="#3157C8" fontSize="13" fontWeight="600">Main lobe</text>
          <text x="-105" y="28" textAnchor="middle" fill="#059669" fontSize="12">Side lobe</text>
          <text x="0" y="75" textAnchor="middle" fill="#92400E" fontSize="12">Back lobe</text>
          <text x="0" y="-103" textAnchor="middle" fill="#92400E" fontSize="11">HPBW</text>
        </g>
        <text x="350" y="300" textAnchor="middle" fill="#64748B" fontSize="12">Schematic pattern used to identify common radiation-pattern features.</text>
      </svg>
      <figcaption>The half-power beamwidth is measured between the two directions where main-beam power falls to half its maximum value.</figcaption>
    </figure>
  );
}

function AntennaFundamentalsLesson() {
  const lesson = antennaFundamentalsLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item,i)=><li key={i}><CheckCircle2 size={18}/>{item}</li>)}
        </ul>
      </section>

      {lesson.sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}
          {section.id==="pattern-types" && <AntennaRadiationPatternDiagram/>}
          {section.id==="polarization" && <AntennaPolarizationDiagram/>}
          {section.id==="beamwidth" && <AntennaParameterDiagram/>}
          {section.points && <ul>{section.points.map((p,i)=><li key={i}>{p}</li>)}</ul>}
          {section.formulas && section.formulas.map((f,i)=>(
            <div className="formula-box" key={i}>
              <strong>{f.name}</strong>
              <div className="formula-math" dangerouslySetInnerHTML={{ __html: katex.renderToString(f.expression, { displayMode: true, throwOnError: false }) }} />
              <small>{f.explanation}</small>
            </div>
          ))}
          {section.table && <div className="responsive-table"><table><thead><tr>{section.table.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
          {("note" in section && typeof section.note === "string") && <div className="syllabus-notice"><strong>Important note</strong><p>{section.note}</p></div>}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.solvedExamples.map((ex,i)=>(
          <div className="example-box" key={i}>
            <h3>{ex.title}</h3>
            <p>{ex.problem}</p>
            {ex.steps.map((s,j)=><p key={j}>{s}</p>)}
            <p><strong>{ex.answer}</strong></p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Practice Questions</h2>
        {lesson.practiceQuestions.map((q,i)=>(
          <details className="example-box" key={i}>
            <summary>{i+1}. {q.question}</summary>
            <p><strong>Answer:</strong> {q.answer}</p>
          </details>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>{lesson.quickRevision.map((p,i)=><li key={i}>{p}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>{lesson.importantQuestions.map((q,i)=><li key={i}>{q}</li>)}</ol>
      </section>
    </>
  );
}
function AntennaTypesApplicationsDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";
  const muted = "#64748B";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">
        Antenna construction and arrangement
      </div>

      {type === "dipole" && (
        <svg viewBox="0 0 720 260" role="img" aria-label="Dipole and monopole antenna structures">
          <g stroke={blue} strokeWidth="7" strokeLinecap="round">
            <path d="M100 115 H310 M410 115 H620" />
            <path d="M200 115 V205 M200 205 H300" strokeWidth="3" />
            <path d="M510 115 V205" strokeWidth="3" />
          </g>
          <path d="M360 90 V140" stroke={dark} strokeWidth="3" />
          <circle cx="360" cy="115" r="8" fill={blue}/>
          <path d="M510 115 V205 M440 205 H580 M450 215 H570 M465 225 H555" stroke={dark} strokeWidth="3" fill="none"/>
          <g fill={dark} fontSize="16" textAnchor="middle">
            <text x="360" y="55" fontWeight="bold">Half-wave dipole</text>
            <text x="200" y="245">Two conducting arms</text>
            <text x="510" y="245">Monopole with ground plane</text>
            <text x="360" y="155">Feed point</text>
          </g>
          <path d="M360 160 V190" stroke={muted} strokeWidth="2" strokeDasharray="4 4"/>
        </svg>
      )}

      {type === "loop-helical" && (
        <svg viewBox="0 0 720 270" role="img" aria-label="Loop and helical antenna structures">
          <circle cx="180" cy="125" r="75" fill="none" stroke={blue} strokeWidth="7"/>
          <path d="M180 50 V200" stroke={dark} strokeWidth="2" strokeDasharray="5 5"/>
          <path d="M180 125 L180 205" stroke={blue} strokeWidth="4"/>
          <g fill="none" stroke={blue} strokeWidth="5">
            <path d="M430 50 C500 50 500 90 430 90 C360 90 360 130 430 130 C500 130 500 170 430 170 C360 170 360 210 430 210"/>
            <path d="M430 50 V210" stroke={dark} strokeWidth="2" strokeDasharray="5 5"/>
          </g>
          <g fill={dark} fontSize="17" textAnchor="middle">
            <text x="180" y="235" fontWeight="bold">Loop antenna</text>
            <text x="430" y="245" fontWeight="bold">Helical antenna</text>
            <text x="180" y="25">Closed conducting path</text>
            <text x="430" y="25">Wound conductor</text>
          </g>
        </svg>
      )}

      {type === "yagi" && (
        <svg viewBox="0 0 720 280" role="img" aria-label="Yagi Uda antenna with reflector driven element and directors">
          <path d="M90 145 H630" stroke={dark} strokeWidth="5"/>
          <g stroke={blue} strokeWidth="7" strokeLinecap="round">
            <path d="M145 65 V225"/>
            <path d="M265 80 V210"/>
            <path d="M390 90 V200"/>
            <path d="M500 95 V195"/>
            <path d="M600 100 V190"/>
          </g>
          <path d="M265 145 L265 230" stroke={dark} strokeWidth="2" strokeDasharray="4 4"/>
          <g fill={dark} fontSize="15" textAnchor="middle">
            <text x="145" y="40">Reflector</text>
            <text x="265" y="55">Driven element</text>
            <text x="390" y="65">Director 1</text>
            <text x="500" y="70">Director 2</text>
            <text x="600" y="75">Director 3</text>
            <text x="360" y="270">Supporting boom</text>
          </g>
          <path d="M300 115 H680" stroke={blue} strokeWidth="2" strokeDasharray="7 5"/>
          <path d="M670 105 L685 115 L670 125" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="490" y="105" fill={blue} fontSize="14">Forward direction</text>
        </svg>
      )}

      {type === "aperture" && (
        <svg viewBox="0 0 720 280" role="img" aria-label="Horn and slot antenna structures">
          <path d="M75 95 H220 L350 35 V245 L220 185 H75 Z" fill="#DBEAFE" stroke={blue} strokeWidth="4"/>
          <path d="M75 140 H220" stroke={dark} strokeWidth="4"/>
          <path d="M75 110 V170" stroke={dark} strokeWidth="4"/>
          <rect x="435" y="65" width="190" height="150" rx="5" fill="#E2E8F0" stroke={dark} strokeWidth="4"/>
          <rect x="505" y="92" width="45" height="96" rx="4" fill="#FFFFFF" stroke={blue} strokeWidth="3"/>
          <g fill={dark} fontSize="17" textAnchor="middle">
            <text x="210" y="270" fontWeight="bold">Horn antenna</text>
            <text x="530" y="245" fontWeight="bold">Slot antenna</text>
            <text x="210" y="18">Flared waveguide opening</text>
            <text x="530" y="45">Conducting surface</text>
          </g>
        </svg>
      )}

      {type === "patch" && (
        <svg viewBox="0 0 720 280" role="img" aria-label="Exploded microstrip patch antenna layers">
          <rect x="190" y="35" width="340" height="45" rx="4" fill="#3157C8"/>
          <rect x="190" y="105" width="340" height="75" rx="4" fill="#DBEAFE" stroke={blue} strokeWidth="3"/>
          <rect x="190" y="205" width="340" height="25" rx="3" fill="#64748B"/>
          <rect x="310" y="35" width="100" height="45" fill="#60A5FA" stroke="#1E40AF" strokeWidth="2"/>
          <path d="M360 80 V105" stroke={dark} strokeWidth="3" strokeDasharray="4 4"/>
          <g fill={dark} fontSize="16">
            <text x="550" y="63">Metallic patch</text>
            <text x="550" y="145">Dielectric substrate</text>
            <text x="550" y="222">Ground plane</text>
          </g>
          <path d="M530 55 H540 M530 140 H540 M530 215 H540" stroke={dark} strokeWidth="2"/>
          <path d="M360 230 V255" stroke={blue} strokeWidth="4"/>
          <text x="375" y="260" fill={dark} fontSize="14">Feed connection</text>
        </svg>
      )}

      {type === "reflector" && (
        <svg viewBox="0 0 720 280" role="img" aria-label="Parabolic reflector with feed and reflected beam">
          <path d="M160 35 Q360 260 560 35" fill="none" stroke={blue} strokeWidth="8"/>
          <circle cx="360" cy="125" r="9" fill={dark}/>
          <path d="M360 125 L360 150" stroke={dark} strokeWidth="3"/>
          <path d="M360 150 L350 190 L370 190 Z" fill="#64748B"/>
          <g stroke="#3157C8" strokeWidth="2.5" fill="none">
            <path d="M360 150 L205 55 L140 10"/>
            <path d="M360 150 L515 55 L580 10"/>
            <path d="M360 150 L270 80 L225 15"/>
          </g>
          <g fill={dark} fontSize="16" textAnchor="middle">
            <text x="360" y="20" fontWeight="bold">Parabolic reflector</text>
            <text x="410" y="175">Feed near focal point</text>
            <text x="360" y="260">Reflecting surface concentrates radiation</text>
          </g>
        </svg>
      )}

      {type === "arrays" && (
        <svg viewBox="0 0 720 300" role="img" aria-label="Broadside and end fire antenna arrays">
          <g stroke={dark} strokeWidth="3">
            <path d="M75 85 H300 M75 200 H300"/>
          </g>
          <g fill={blue}>
            {[100,160,220,280].map(x => <rect key={x} x={x-5} y="65" width="10" height="40" rx="3"/>)}
            {[100,160,220,280].map(x => <rect key={x} x={x-5} y="180" width="10" height="40" rx="3"/>)}
          </g>
          <g stroke={blue} strokeWidth="2.5" fill="none">
            <path d="M190 85 V15 M180 25 L190 12 L200 25"/>
            <path d="M190 200 H360 M348 190 L362 200 L348 210"/>
          </g>
          <g fill={dark} fontSize="17" textAnchor="middle">
            <text x="190" y="125" fontWeight="bold">Broadside array</text>
            <text x="190" y="150">Perpendicular beam</text>
            <text x="190" y="265" fontWeight="bold">End-fire array</text>
            <text x="190" y="290">Axial beam direction</text>
          </g>
          <path d="M400 85 H650" stroke={dark} strokeWidth="3"/>
          <g fill={blue}>
            {[430,490,550,610].map(x => <circle key={x} cx={x} cy="85" r="8"/>)}
          </g>
          <path d="M520 85 L520 15 M510 25 L520 12 L530 25" stroke={blue} strokeWidth="2.5" fill="none"/>
          <text x="520" y="125" fill={dark} fontSize="17" textAnchor="middle" fontWeight="bold">Phased array</text>
          <text x="520" y="150" fill={dark} fontSize="14" textAnchor="middle">Electronic beam steering</text>
        </svg>
      )}

      <figcaption>
        Conceptual structural illustration. Actual antenna dimensions and radiation patterns depend on the design and operating frequency.
      </figcaption>
    </figure>
  );
}

function AntennaTypesApplicationsLesson() {
  const lesson = antennaTypesApplicationsLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <p>After completing this learning concept, you should be able to:</p>
        <ul className="objective-list">
          {lesson.objectives.map((objective, index) => (
            <li key={index}><CheckCircle2 size={17} /> {objective}</li>
          ))}
        </ul>
      </section>

      {lesson.sections.map(section => (
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs?.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {section.diagram && (
            <AntennaTypesApplicationsDiagram type={section.diagram} />
          )}

          {section.points && (
            <ul>
              {section.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          )}

          {("formulas" in section && Array.isArray(section.formulas)) && section.formulas.map((formula: any, index: number) => (
            <div className="formula-box" key={index}>
              <strong>{formula.name}</strong>
              <div
                className="formula-math"
                dangerouslySetInnerHTML={{
                  __html: katex.renderToString(formula.expression, {
                    displayMode: true,
                    throwOnError: false
                  })
                }}
              />
              <small>{formula.explanation}</small>
            </div>
          ))}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading, index) => (
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, index) => (
                    <tr key={index}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example, index) => (
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step, stepIndex) => (
                <li key={stepIndex}>{step}</li>
              ))}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question, index) => (
            <li key={index}>{question}</li>
          ))}
        </ol>
      </section>
    </>
  );
}
function RFDesignDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">RF system technical diagram</div>

      {type === "architecture" && (
        <svg viewBox="0 0 760 210" role="img" aria-label="RF transmitter and receiver block diagram">
          {[
            [20,"Information"],[170,"Modulator"],[320,"RF amplifier"],[470,"Antenna"]
          ].map(([x,label]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y="45" width="125" height="65" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+62} y="83" textAnchor="middle" fontSize="14" fill={dark}>{label}</text>
            </g>
          ))}
          <path d="M145 78 H170 M295 78 H320 M445 78 H470" stroke={blue} strokeWidth="3"/>
          <path d="M455 70 L470 78 L455 86 M305 70 L320 78 L305 86 M155 70 L170 78 L155 86" stroke={blue} strokeWidth="2" fill="none"/>
          <path d="M600 45 L650 78 L600 110" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M620 55 L670 78 L620 100" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="625" y="140" textAnchor="middle" fill={dark} fontSize="14">Wireless channel</text>
          <text x="380" y="185" textAnchor="middle" fill={dark} fontSize="15">Simplified RF transmitter signal path</text>
        </svg>
      )}

      {type === "transmission" && (
        <svg viewBox="0 0 720 250" role="img" aria-label="Coaxial cable and microstrip transmission line cross sections">
          <circle cx="180" cy="110" r="76" fill="#CBD5E1" stroke={dark} strokeWidth="4"/>
          <circle cx="180" cy="110" r="55" fill="#FFFFFF" stroke={blue} strokeWidth="3"/>
          <circle cx="180" cy="110" r="12" fill="#3157C8"/>
          <rect x="390" y="60" width="250" height="100" rx="4" fill="#DBEAFE" stroke={blue} strokeWidth="3"/>
          <rect x="390" y="155" width="250" height="12" fill="#64748B"/>
          <rect x="470" y="45" width="90" height="15" fill="#3157C8"/>
          <g fill={dark} fontSize="15" textAnchor="middle">
            <text x="180" y="215" fontWeight="bold">Coaxial cable</text>
            <text x="515" y="215" fontWeight="bold">Microstrip line</text>
            <text x="180" y="20">Cross-section</text>
            <text x="515" y="25">Cross-section</text>
          </g>
          <g fill={dark} fontSize="12">
            <text x="25" y="110">Shield</text>
            <text x="185" y="114">Core</text>
            <text x="575" y="55">Trace</text>
            <text x="575" y="185">Ground</text>
          </g>
        </svg>
      )}

      {type === "matching" && (
        <svg viewBox="0 0 720 245" role="img" aria-label="Matched and mismatched transmission line comparison">
          <g stroke={dark} strokeWidth="4" fill="none">
            <path d="M50 75 H340 M50 180 H340"/>
          </g>
          <g stroke={blue} strokeWidth="3" fill="none">
            <path d="M75 65 L90 75 L75 85 M150 65 L165 75 L150 85"/>
            <path d="M250 65 L265 75 L250 85"/>
            <path d="M270 170 L255 180 L270 190 M190 170 L175 180 L190 190"/>
          </g>
          <rect x="340" y="55" width="65" height="40" rx="5" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <rect x="340" y="160" width="65" height="40" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2"/>
          <g fill={dark} fontSize="15">
            <text x="50" y="35">Incident signal</text>
            <text x="415" y="80">Matched load</text>
            <text x="415" y="185">Mismatched load</text>
            <text x="415" y="205" fontSize="12">Reflected signal present</text>
          </g>
          <text x="220" y="130" textAnchor="middle" fill={blue} fontSize="15">Transmission line</text>
          <text x="360" y="235" textAnchor="middle" fill={dark} fontSize="14">Conceptual comparison of reflection behavior</text>
        </svg>
      )}

      {type === "twoport" && (
        <svg viewBox="0 0 720 230" role="img" aria-label="Two port network showing S parameters">
          <rect x="265" y="65" width="190" height="100" rx="12" fill="#DBEAFE" stroke={blue} strokeWidth="3"/>
          <text x="360" y="120" textAnchor="middle" fill={dark} fontSize="19" fontWeight="bold">RF Network</text>
          <g stroke={blue} strokeWidth="3" fill="none">
            <path d="M40 90 H265 M455 90 H680"/>
            <path d="M245 80 L265 90 L245 100 M660 80 L680 90 L660 100"/>
            <path d="M265 145 H40 M455 145 H680"/>
            <path d="M60 135 L40 145 L60 155 M660 135 L680 145 L660 155"/>
          </g>
          <g fill={dark} fontSize="16">
            <text x="130" y="65">Port 1</text>
            <text x="565" y="65">Port 2</text>
            <text x="130" y="180">S11 / S21</text>
            <text x="565" y="180">S22 / S12</text>
          </g>
          <text x="360" y="215" textAnchor="middle" fill={dark} fontSize="14">Two-port scattering parameter model</text>
        </svg>
      )}

      {type === "components" && (
        <svg viewBox="0 0 720 255" role="img" aria-label="RF circuit component block chain">
          {[
            [20,"Filter"],[165,"LNA"],[310,"Mixer"],[455,"IF filter"],[600,"Output"]
          ].map(([x,label]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y="65" width="105" height="60" rx="7" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+52} y="100" textAnchor="middle" fill={dark} fontSize="15">{label}</text>
            </g>
          ))}
          {[125,270,415,560].map(x => (
            <path key={x} d={`M${x} 95 H${x+40}`} stroke={blue} strokeWidth="3"/>
          ))}
          <path d="M350 65 V25 H400" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="405" y="30" fill={dark} fontSize="13">Local oscillator</text>
          <text x="360" y="195" textAnchor="middle" fill={dark} fontSize="15">Simplified receiver signal-processing chain</text>
        </svg>
      )}

      {type === "pcb" && (
        <svg viewBox="0 0 720 255" role="img" aria-label="Conceptual RF PCB layout with RF trace ground plane and components">
          <rect x="90" y="35" width="540" height="175" rx="9" fill="#DCFCE7" stroke="#15803D" strokeWidth="3"/>
          <path d="M125 120 H250 V85 H390 V120 H575" stroke={blue} strokeWidth="8" fill="none"/>
          <rect x="250" y="60" width="70" height="50" rx="4" fill="#FFFFFF" stroke={dark} strokeWidth="2"/>
          <rect x="390" y="95" width="75" height="50" rx="4" fill="#FFFFFF" stroke={dark} strokeWidth="2"/>
          <g fill={dark} fontSize="13" textAnchor="middle">
            <text x="285" y="90">RF IC</text>
            <text x="427" y="125">Filter</text>
            <text x="160" y="100">RF input</text>
            <text x="540" y="100">RF output</text>
            <text x="360" y="190">Ground reference region</text>
          </g>
          <path d="M115 165 H605" stroke="#15803D" strokeWidth="2" strokeDasharray="5 5"/>
          <text x="360" y="240" textAnchor="middle" fill={dark} fontSize="14">Simplified PCB layout concept</text>
        </svg>
      )}

      <figcaption>
        Conceptual RF engineering diagram. Actual circuit topology, dimensions and measured performance depend on the design.
      </figcaption>
    </figure>
  );
}

function RFDesignLesson() {
  const lesson = rfDesignLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item, index) => (
            <li key={index}><CheckCircle2 size={17} /> {item}</li>
          ))}
        </ul>
      </section>

      {lesson.sections.map(section => (
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs?.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {section.diagram && <RFDesignDiagram type={section.diagram} />}

          {section.points && (
            <ul>
              {section.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          )}

          {("formulas" in section && Array.isArray(section.formulas)) && section.formulas.map((formula: any, index: number) => (
            <div className="formula-box" key={index}>
              <strong>{formula.name}</strong>
              <div
                className="formula-math"
                dangerouslySetInnerHTML={{
                  __html: katex.renderToString(formula.expression, {
                    displayMode: true,
                    throwOnError: false
                  })
                }}
              />
              <small>{formula.explanation}</small>
            </div>
          ))}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading, index) => (
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, index) => (
                    <tr key={index}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example, index) => (
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step, stepIndex) => (
                <li key={stepIndex}>{step}</li>
              ))}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question, index) => <li key={index}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function SatelliteCommunicationDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Satellite communication technical diagram</div>

      {type === "architecture" && (
        <svg viewBox="0 0 760 280" role="img" aria-label="Satellite communication architecture">
          <rect x="30" y="170" width="170" height="70" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <rect x="560" y="170" width="170" height="70" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <g fill={dark} fontSize="16" textAnchor="middle">
            <text x="115" y="200" fontWeight="bold">Transmitting</text>
            <text x="115" y="222">Earth station</text>
            <text x="645" y="200" fontWeight="bold">Receiving</text>
            <text x="645" y="222">Earth station</text>
          </g>
          <g transform="translate(380 85)">
            <rect x="-45" y="-22" width="90" height="44" rx="10" fill="#DBEAFE" stroke={blue} strokeWidth="3"/>
            <path d="M-45 -10 L-85 -32 M45 -10 L85 -32 M-25 22 L-35 50 M25 22 L35 50" stroke={dark} strokeWidth="3"/>
            <path d="M-20 -22 L-32 -48 L0 -35 L32 -48 L20 -22" fill="none" stroke={blue} strokeWidth="3"/>
            <text x="0" y="75" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Communication satellite</text>
          </g>
          <path d="M200 175 L330 105" stroke={blue} strokeWidth="3" strokeDasharray="8 5"/>
          <path d="M315 102 L332 104 L323 119" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M430 105 L560 175" stroke="#15803D" strokeWidth="3" strokeDasharray="8 5"/>
          <path d="M545 167 L562 176 L544 182" stroke="#15803D" strokeWidth="3" fill="none"/>
          <g fill={dark} fontSize="15" textAnchor="middle">
            <text x="250" y="125">Uplink</text>
            <text x="510" y="125">Downlink</text>
          </g>
          <text x="380" y="265" fill={dark} textAnchor="middle" fontSize="14">Simplified satellite communication architecture</text>
        </svg>
      )}

      {type === "working" && (
        <svg viewBox="0 0 760 300" role="img" aria-label="Satellite communication working sequence">
          {[
            [15,"Information"],[165,"Earth station"],[315,"Satellite"],[465,"Earth station"],[615,"Recovered data"]
          ].map(([x,label]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y="85" width="130" height="65" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+65} y="122" textAnchor="middle" fill={dark} fontSize="14">{label}</text>
            </g>
          ))}
          {[145,295,445,595].map(x => (
            <g key={x}>
              <path d={`M${x} 118 H${x+20}`} stroke={blue} strokeWidth="3"/>
              <path d={`M${x+10} 110 L${x+21} 118 L${x+10} 126`} stroke={blue} strokeWidth="2" fill="none"/>
            </g>
          ))}
          <g fill={dark} fontSize="14" textAnchor="middle">
            <text x="80" y="55">1. Source</text>
            <text x="230" y="55">2. Uplink</text>
            <text x="380" y="55">3. Processing</text>
            <text x="530" y="55">4. Downlink</text>
            <text x="680" y="55">5. Destination</text>
          </g>
          <text x="380" y="220" fill={dark} fontSize="16" textAnchor="middle">Signal transmission and reception sequence</text>
          <text x="380" y="250" fill="#64748B" fontSize="13" textAnchor="middle">The satellite relays the signal between geographically separated earth stations.</text>
        </svg>
      )}

      {type === "links" && (
        <svg viewBox="0 0 720 260" role="img" aria-label="Uplink and downlink communication directions">
          <path d="M95 170 L350 65" stroke={blue} strokeWidth="4" strokeDasharray="8 5"/>
          <path d="M335 65 L355 62 L346 82" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M370 65 L625 170" stroke="#15803D" strokeWidth="4" strokeDasharray="8 5"/>
          <path d="M605 162 L628 172 L607 181" stroke="#15803D" strokeWidth="3" fill="none"/>
          <g fill={dark} fontSize="16" textAnchor="middle">
            <text x="95" y="205">Earth station</text>
            <text x="350" y="35" fontWeight="bold">Satellite</text>
            <text x="625" y="205">Earth station</text>
            <text x="200" y="105" fill={blue}>Uplink</text>
            <text x="520" y="105" fill="#15803D">Downlink</text>
          </g>
          <path d="M350 48 L315 20 M350 48 L385 20" stroke={dark} strokeWidth="3"/>
          <rect x="320" y="45" width="60" height="30" rx="5" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="360" y="245" textAnchor="middle" fill={dark} fontSize="14">Separate communication paths</text>
        </svg>
      )}

      {type === "transponder" && (
        <svg viewBox="0 0 760 245" role="img" aria-label="Satellite transponder block diagram">
          {[
            [10,"Receive"],[160,"LNA"],[310,"Filter"],[460,"Frequency\nconverter"],[610,"Power\namplifier"]
          ].map(([x,label]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y="75" width="125" height="65" rx="7" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              {(String(label).split("\n")).map((line,index) => (
                <text key={index} x={Number(x)+62} y={103+index*18} fill={dark} textAnchor="middle" fontSize="14">{line}</text>
              ))}
            </g>
          ))}
          {[135,285,435,585].map(x => (
            <path key={x} d={`M${x} 108 H${x+25} M${x+15} 100 L${x+26} 108 L${x+15} 116`} stroke={blue} strokeWidth="2.5" fill="none"/>
          ))}
          <path d="M735 108 H750" stroke="#15803D" strokeWidth="3"/>
          <text x="380" y="195" textAnchor="middle" fill={dark} fontSize="15">Simplified bent-pipe transponder signal path</text>
          <text x="380" y="220" textAnchor="middle" fill="#64748B" fontSize="13">The signal is amplified, filtered and frequency-converted before retransmission.</text>
        </svg>
      )}

      {type === "subsystems" && (
        <svg viewBox="0 0 720 280" role="img" aria-label="Major satellite subsystems">
          <rect x="275" y="95" width="170" height="80" rx="12" fill="#DBEAFE" stroke={blue} strokeWidth="3"/>
          <text x="360" y="140" textAnchor="middle" fill={dark} fontWeight="bold" fontSize="18">Satellite</text>
          {[
            [55,25,"Communication"],
            [485,25,"Power"],
            [55,205,"Attitude and orbit"],
            [485,205,"Thermal control"]
          ].map(([x,y,label]) => (
            <g key={String(label)}>
              <rect x={Number(x)} y={Number(y)} width="180" height="48" rx="7" fill="#F1F5F9" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+90} y={Number(y)+29} fill={dark} fontSize="14" textAnchor="middle">{label}</text>
              <path d={`M${Number(x)<360?235:485} ${Number(y)<100?73:205} L${Number(x)<360?275:445} ${Number(y)<100?112:165}`} stroke={blue} strokeWidth="2"/>
            </g>
          ))}
          <rect x="270" y="215" width="180" height="45" rx="7" fill="#F1F5F9" stroke={blue} strokeWidth="2"/>
          <text x="360" y="242" fill={dark} fontSize="14" textAnchor="middle">Telemetry and command</text>
          <path d="M360 175 V215" stroke={blue} strokeWidth="2"/>
        </svg>
      )}

      {type === "earthstation" && (
        <svg viewBox="0 0 720 260" role="img" aria-label="Earth station equipment">
          <path d="M90 185 Q180 25 270 185" fill="#DBEAFE" stroke={blue} strokeWidth="4"/>
          <path d="M180 105 L180 210 M145 210 H215" stroke={dark} strokeWidth="4" fill="none"/>
          <path d="M180 105 L235 65" stroke={dark} strokeWidth="3"/>
          <path d="M235 65 L260 85" stroke={blue} strokeWidth="3"/>
          <rect x="340" y="55" width="300" height="155" rx="10" fill="#F1F5F9" stroke={blue} strokeWidth="2"/>
          {["RF transmitter and receiver","Modem and signal processing","Power and control equipment"].map((label,index) => (
            <g key={label}>
              <rect x="365" y={75+index*42} width="250" height="30" rx="4" fill="#DBEAFE"/>
              <text x="490" y={95+index*42} textAnchor="middle" fill={dark} fontSize="13">{label}</text>
            </g>
          ))}
          <g fill={dark} fontSize="16" textAnchor="middle">
            <text x="180" y="240">Parabolic antenna</text>
            <text x="490" y="235">Earth station equipment</text>
          </g>
        </svg>
      )}

      <figcaption>
        Conceptual satellite communication diagram. Actual system architecture varies with satellite orbit, payload design and communication service.
      </figcaption>
    </figure>
  );
}

function SatelliteFundamentalsLesson() {
  const lesson = satelliteFundamentalsLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item, index) => (
            <li key={index}><CheckCircle2 size={17} /> {item}</li>
          ))}
        </ul>
      </section>

      {lesson.sections.map(section => (
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs?.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {section.diagram && (
            <SatelliteCommunicationDiagram type={section.diagram} />
          )}

          {section.points && (
            <ul>
              {section.points.map((point, index) => <li key={index}>{point}</li>)}
            </ul>
          )}

          {("formulas" in section && Array.isArray(section.formulas)) && section.formulas.map((formula: any, index: number) => (
            <div className="formula-box" key={index}>
              <strong>{formula.name}</strong>
              <div
                className="formula-math"
                dangerouslySetInnerHTML={{
                  __html: katex.renderToString(formula.expression, {
                    displayMode: true,
                    throwOnError: false
                  })
                }}
              />
              <small>{formula.explanation}</small>
            </div>
          ))}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading, index) => (
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, index) => (
                    <tr key={index}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example, index) => (
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step, stepIndex) => (
                <li key={stepIndex}>{step}</li>
              ))}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question, index) => <li key={index}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function SatelliteOrbitDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Satellite orbit and link diagram</div>

      {type === "geo" && (
        <svg viewBox="0 0 680 300" role="img" aria-label="Geostationary satellite orbit">
          <circle cx="340" cy="145" r="62" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <path d="M280 145 Q340 115 400 145 Q340 175 280 145" fill="none" stroke={blue} strokeWidth="2"/>
          <ellipse cx="340" cy="145" rx="145" ry="105" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="7 5"/>
          <circle cx="340" cy="40" r="9" fill="#15803D"/>
          <circle cx="340" cy="250" r="9" fill="#15803D"/>
          <g fill={dark} fontSize="15" textAnchor="middle">
            <text x="340" y="150" fontWeight="bold">Earth</text>
            <text x="340" y="22">GEO satellite</text>
            <text x="340" y="280">Equatorial plane</text>
          </g>
          <path d="M340 40 L340 83" stroke={blue} strokeWidth="2"/>
          <text x="510" y="105" fill={dark} fontSize="14">Circular equatorial</text>
          <text x="510" y="125" fill={dark} fontSize="14">orbit</text>
        </svg>
      )}

      {type === "footprint" && (
        <svg viewBox="0 0 680 300" role="img" aria-label="Satellite footprint and coverage">
          <path d="M70 210 Q340 270 610 210" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <path d="M340 55 L185 210 L495 210 Z" fill="#BFDBFE" opacity="0.65" stroke={blue} strokeWidth="2"/>
          <rect x="315" y="40" width="50" height="24" rx="5" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <path d="M315 48 L295 30 M365 48 L385 30" stroke={dark} strokeWidth="2"/>
          <path d="M185 210 Q340 250 495 210" fill="none" stroke="#15803D" strokeWidth="4"/>
          <g fill={dark} textAnchor="middle" fontSize="15">
            <text x="340" y="25">Satellite</text>
            <text x="340" y="185">Coverage footprint</text>
            <text x="340" y="285">Earth surface</text>
          </g>
        </svg>
      )}

      {type === "link" && (
        <svg viewBox="0 0 740 290" role="img" aria-label="Satellite uplink and downlink system">
          <rect x="20" y="175" width="165" height="70" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <rect x="555" y="175" width="165" height="70" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <rect x="290" y="45" width="160" height="70" rx="10" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <g fill={dark} textAnchor="middle" fontSize="15">
            <text x="102" y="205" fontWeight="bold">Transmitting</text>
            <text x="102" y="225">Earth station</text>
            <text x="638" y="205" fontWeight="bold">Receiving</text>
            <text x="638" y="225">Earth station</text>
            <text x="370" y="75" fontWeight="bold">Satellite</text>
            <text x="370" y="96">Transponder</text>
            <text x="235" y="105">Uplink</text>
            <text x="500" y="105">Downlink</text>
          </g>
          <path d="M185 175 L290 115" stroke={blue} strokeWidth="3" strokeDasharray="7 5"/>
          <path d="M275 114 L292 114 L284 130" fill="none" stroke={blue} strokeWidth="3"/>
          <path d="M450 115 L555 175" stroke="#15803D" strokeWidth="3" strokeDasharray="7 5"/>
          <path d="M538 168 L557 177 L538 181" fill="none" stroke="#15803D" strokeWidth="3"/>
          <text x="370" y="270" textAnchor="middle" fill={dark} fontSize="14">Complete satellite communication path</text>
        </svg>
      )}

      <figcaption>
        Simplified conceptual illustration. Actual orbital geometry, coverage and link design depend on the satellite system.
      </figcaption>
    </figure>
  );
}

function SatelliteOrbitsLinksLesson() {
  const lesson = satelliteOrbitsLinksLesson;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item, index) => (
            <li key={index}><CheckCircle2 size={17} /> {item}</li>
          ))}
        </ul>
      </section>

      {lesson.sections.map(section => (
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {"diagram" in section && section.diagram && (
            <SatelliteOrbitDiagram type={section.diagram} />
          )}

          {"points" in section && section.points && (
            <ul>
              {section.points.map((point, index) => <li key={index}>{point}</li>)}
            </ul>
          )}

          {"formulas" in section && Array.isArray(section.formulas) && (
            <div>
              {section.formulas.map((formula, index) => (
                <div className="formula-box" key={index}>
                  <strong>{formula.name}</strong>
                  <div
                    className="formula-math"
                    dangerouslySetInnerHTML={{
                      __html: katex.renderToString(formula.expression, {
                        displayMode: true,
                        throwOnError: false
                      })
                    }}
                  />
                  <small>{formula.explanation}</small>
                </div>
              ))}
            </div>
          )}

          {"table" in section && section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading, index) => (
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, index) => (
                    <tr key={index}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example, index) => (
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step, stepIndex) => (
                <li key={stepIndex}>{step}</li>
              ))}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question, index) => <li key={index}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function OpticalFiberDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Optical fiber technical diagram</div>

      {type === "construction" && (
        <svg viewBox="0 0 700 250" role="img" aria-label="Optical fiber construction">
          <rect x="80" y="65" width="540" height="125" rx="62" fill="#CBD5E1" stroke={dark} strokeWidth="2"/>
          <rect x="80" y="88" width="540" height="79" rx="39" fill="#93C5FD" stroke={blue} strokeWidth="2"/>
          <rect x="80" y="112" width="540" height="31" rx="15" fill="#2563EB"/>
          <g stroke={dark} strokeWidth="1.5" fill="none">
            <path d="M150 112 L120 40 H65"/>
            <path d="M360 87 L360 30"/>
            <path d="M520 155 L560 215 H635"/>
          </g>
          <g fill={dark} fontSize="15">
            <text x="25" y="32">Core</text>
            <text x="375" y="27">Cladding</text>
            <text x="515" y="235">Protective coating</text>
          </g>
        </svg>
      )}

      {type === "tir" && (
        <svg viewBox="0 0 700 280" role="img" aria-label="Total internal reflection in optical fiber">
          <rect x="55" y="55" width="590" height="170" rx="12" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <rect x="55" y="85" width="590" height="110" rx="5" fill="#93C5FD"/>
          <path d="M75 140 L165 90 L255 190 L345 90 L435 190 L525 90 L620 140" stroke="#1D4ED8" strokeWidth="4" fill="none"/>
          <path d="M75 140 L110 140" stroke="#15803D" strokeWidth="4"/>
          <g fill={dark} fontSize="15">
            <text x="350" y="75" textAnchor="middle">Core</text>
            <text x="350" y="250" textAnchor="middle">Cladding surrounds the core</text>
            <text x="100" y="35">Guided light ray</text>
          </g>
        </svg>
      )}

      {type === "acceptance" && (
        <svg viewBox="0 0 700 280" role="img" aria-label="Acceptance cone of an optical fiber">
          <rect x="320" y="115" width="330" height="55" rx="25" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <path d="M40 40 L320 115 L320 170 Z" fill="#BFDBFE" opacity="0.7" stroke={blue} strokeWidth="2"/>
          <path d="M40 210 L320 170" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M40 40 L320 115" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M40 125 L320 142" stroke="#15803D" strokeWidth="3"/>
          <g fill={dark} fontSize="15">
            <text x="95" y="25">Acceptance cone</text>
            <text x="380" y="150">Fiber core</text>
            <text x="120" y="155">θₐ</text>
            <text x="340" y="220">Fiber axis</text>
          </g>
        </svg>
      )}

      {type === "types" && (
        <svg viewBox="0 0 700 290" role="img" aria-label="Single-mode and multimode fiber comparison">
          <g>
            <rect x="30" y="65" width="290" height="120" rx="12" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
            <rect x="30" y="100" width="290" height="50" fill="#93C5FD"/>
            <path d="M45 125 H300" stroke="#1D4ED8" strokeWidth="4"/>
            <text x="175" y="35" textAnchor="middle" fill={dark} fontSize="17" fontWeight="bold">Single-mode</text>
            <text x="175" y="215" textAnchor="middle" fill={dark} fontSize="14">One dominant mode</text>
          </g>
          <g>
            <rect x="380" y="65" width="290" height="120" rx="12" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
            <rect x="380" y="100" width="290" height="50" fill="#93C5FD"/>
            <path d="M395 110 L450 140 L505 110 L560 140 L650 110 M395 140 L450 110 L505 140 L560 110 L650 140" stroke="#1D4ED8" strokeWidth="3" fill="none"/>
            <text x="525" y="35" textAnchor="middle" fill={dark} fontSize="17" fontWeight="bold">Multimode</text>
            <text x="525" y="215" textAnchor="middle" fill={dark} fontSize="14">Multiple propagation modes</text>
          </g>
          <text x="350" y="265" textAnchor="middle" fill={dark} fontSize="13">Conceptual comparison; diagrams are not to scale.</text>
        </svg>
      )}

      {type === "index" && (
        <svg viewBox="0 0 700 290" role="img" aria-label="Step-index and graded-index refractive index profiles">
          <g>
            <path d="M45 210 V55 M45 210 H315" stroke={dark} strokeWidth="2" fill="none"/>
            <path d="M65 80 H130 V155 H230 V80 H295" stroke={blue} strokeWidth="4" fill="none"/>
            <text x="175" y="35" fill={dark} textAnchor="middle" fontSize="16">Step-index</text>
            <text x="175" y="245" fill={dark} textAnchor="middle" fontSize="13">Position across fiber</text>
          </g>
          <g>
            <path d="M385 210 V55 M385 210 H655" stroke={dark} strokeWidth="2" fill="none"/>
            <path d="M405 80 Q520 80 520 80 Q600 80 635 155" stroke={blue} strokeWidth="4" fill="none"/>
            <path d="M405 80 Q520 80 520 80 Q600 80 635 155" stroke={blue} strokeWidth="4" fill="none"/>
            <path d="M405 80 Q520 80 520 80 Q600 80 635 155" stroke={blue} strokeWidth="4" fill="none"/>
            <text x="520" y="35" fill={dark} textAnchor="middle" fontSize="16">Graded-index</text>
            <text x="520" y="245" fill={dark} textAnchor="middle" fontSize="13">Position across fiber</text>
          </g>
          <text x="350" y="278" textAnchor="middle" fill={dark} fontSize="12">Illustrative refractive-index profiles</text>
        </svg>
      )}

      {type === "attenuation" && (
        <svg viewBox="0 0 700 270" role="img" aria-label="Optical signal attenuation">
          <rect x="55" y="80" width="590" height="110" rx="10" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <path d="M75 135 L120 105 L165 165 L210 105 L255 165 L300 105 L345 165 L390 105 L435 165 L480 105 L525 165 L570 105 L620 135" stroke="#1D4ED8" strokeWidth="3" fill="none"/>
          <path d="M75 135 L120 118 L165 152 L210 118 L255 152 L300 118 L345 152 L390 118 L435 152 L480 118 L525 152 L570 118 L620 135" stroke="#15803D" strokeWidth="2" strokeDasharray="5 4" fill="none"/>
          <g fill={dark} fontSize="14">
            <text x="75" y="55">Input signal</text>
            <text x="535" y="55">Reduced output</text>
            <text x="350" y="225" textAnchor="middle">Signal power decreases along the fiber</text>
          </g>
        </svg>
      )}

      {type === "dispersion" && (
        <svg viewBox="0 0 700 280" role="img" aria-label="Optical pulse spreading due to dispersion">
          <path d="M55 220 H650 M55 220 V45" stroke={dark} strokeWidth="2" fill="none"/>
          <path d="M75 220 L75 75 Q90 55 105 75 L105 220" stroke={blue} strokeWidth="3" fill="#BFDBFE"/>
          <path d="M300 220 Q330 75 360 220" stroke="#15803D" strokeWidth="3" fill="none"/>
          <path d="M430 220 Q455 110 480 220" stroke="#15803D" strokeWidth="3" fill="none"/>
          <path d="M530 220 Q560 150 590 220" stroke="#15803D" strokeWidth="3" fill="none"/>
          <g fill={dark} fontSize="14">
            <text x="90" y="35" textAnchor="middle">Input pulse</text>
            <text x="445" y="65" textAnchor="middle">Broadened output pulse</text>
            <text x="350" y="260" textAnchor="middle">Pulse spreading during propagation</text>
          </g>
        </svg>
      )}

      {type === "system" && (
        <svg viewBox="0 0 720 250" role="img" aria-label="Optical fiber communication system block diagram">
          {[
            [15,"Electrical\ninput"],[160,"Optical\ntransmitter"],[330,"Optical\nfiber"],[500,"Optical\nreceiver"],[650,"Output"]
          ].map(([x,label]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y="85" width="115" height="70" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              {String(label).split("\n").map((line,index) => (
                <text key={index} x={Number(x)+57} y={115+index*18} fill={dark} textAnchor="middle" fontSize="13">{line}</text>
              ))}
            </g>
          ))}
          {[130,285,455,625].map(x => (
            <g key={x}>
              <path d={`M${x} 120 H${x+25}`} stroke={blue} strokeWidth="2.5"/>
              <path d={`M${x+15} 112 L${x+26} 120 L${x+15} 128`} stroke={blue} strokeWidth="2" fill="none"/>
            </g>
          ))}
          <text x="360" y="205" textAnchor="middle" fill={dark} fontSize="14">Electrical → Optical → Fiber channel → Electrical</text>
        </svg>
      )}

      <figcaption>
        Conceptual optical fiber diagram. Actual fiber dimensions, ray paths and system components depend on the fiber and communication design.
      </figcaption>
    </figure>
  );
}

function OpticalFiberFundamentalsLesson() {
  const lesson = opticalFiberFundamentalsLesson;
  const sections: any[] = lesson.sections;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item, index) => (
            <li key={index}><CheckCircle2 size={17} /> {item}</li>
          ))}
        </ul>
      </section>

      {sections.map(section => (
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs.map((paragraph: string, index: number) => (
            <p key={index}>{paragraph}</p>
          ))}

          {section.diagram && <OpticalFiberDiagram type={section.diagram} />}

          {section.points && (
            <ul>
              {section.points.map((point: string, index: number) => <li key={index}>{point}</li>)}
            </ul>
          )}

          {section.formulas && section.formulas.map((formula: any, index: number) => (
            <div className="formula-box" key={index}>
              <strong>{formula.name}</strong>
              <div
                className="formula-math"
                dangerouslySetInnerHTML={{
                  __html: katex.renderToString(formula.expression, {
                    displayMode: true,
                    throwOnError: false
                  })
                }}
              />
              <small>{formula.explanation}</small>
            </div>
          ))}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading: string, index: number) => (
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row: string[], index: number) => (
                    <tr key={index}>
                      {row.map((cell: string, cellIndex: number) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example, index) => (
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step, stepIndex) => <li key={stepIndex}>{step}</li>)}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question, index) => <li key={index}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function OpticalFiberCommunicationDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Optical fiber communication diagram</div>

      {type === "system" && (
        <svg viewBox="0 0 760 250" role="img" aria-label="Optical fiber communication system">
          {[
            [15,"Electrical\ninput"],[165,"Optical\ntransmitter"],[325,"Optical\nfiber"],[485,"Optical\nreceiver"],[645,"Output"]
          ].map(([x,label]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y="80" width="105" height="70" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              {String(label).split("\n").map((line,index) => (
                <text key={index} x={Number(x)+52} y={110+index*18} textAnchor="middle" fill={dark} fontSize="13">{line}</text>
              ))}
            </g>
          ))}
          {[120,270,430,590].map(x => (
            <g key={x}>
              <path d={`M${x} 115 H${x+40}`} stroke={blue} strokeWidth="2.5"/>
              <path d={`M${x+30} 107 L${x+41} 115 L${x+30} 123`} stroke={blue} strokeWidth="2" fill="none"/>
            </g>
          ))}
          <text x="380" y="205" textAnchor="middle" fill={dark} fontSize="14">Electrical → Optical → Optical channel → Electrical</text>
        </svg>
      )}

      {type === "transmitter" && (
        <svg viewBox="0 0 680 230" role="img" aria-label="Optical transmitter block diagram">
          {[
            [20,"Input signal"],[205,"Driver circuit"],[390,"LED / Laser"],[555,"Fiber"]
          ].map(([x,label]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y="80" width="115" height="65" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+57} y="118" textAnchor="middle" fill={dark} fontSize="14">{label}</text>
            </g>
          ))}
          {[135,320,505].map(x => (
            <g key={x}>
              <path d={`M${x} 112 H${x+65}`} stroke={blue} strokeWidth="2.5"/>
              <path d={`M${x+55} 104 L${x+66} 112 L${x+55} 120`} stroke={blue} strokeWidth="2" fill="none"/>
            </g>
          ))}
          <text x="340" y="195" textAnchor="middle" fill={dark} fontSize="14">Electrical input is converted into optical output</text>
        </svg>
      )}

      {type === "sources" && (
        <svg viewBox="0 0 680 250" role="img" aria-label="LED and laser diode optical sources">
          <g>
            <rect x="70" y="65" width="210" height="110" rx="10" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
            <path d="M145 120 L205 90 M145 120 L205 150" stroke="#15803D" strokeWidth="3"/>
            <path d="M195 85 L210 88 L204 103 M195 145 L210 152 L204 137" stroke="#15803D" strokeWidth="2" fill="none"/>
            <text x="175" y="40" textAnchor="middle" fill={dark} fontSize="17" fontWeight="bold">LED</text>
            <text x="175" y="205" textAnchor="middle" fill={dark} fontSize="13">Spontaneous emission</text>
          </g>
          <g>
            <rect x="400" y="65" width="210" height="110" rx="10" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
            <path d="M430 120 H580" stroke="#15803D" strokeWidth="4"/>
            <path d="M565 110 L582 120 L565 130" stroke="#15803D" strokeWidth="3" fill="none"/>
            <text x="505" y="40" textAnchor="middle" fill={dark} fontSize="17" fontWeight="bold">Laser diode</text>
            <text x="505" y="205" textAnchor="middle" fill={dark} fontSize="13">Stimulated emission</text>
          </g>
        </svg>
      )}

      {type === "receiver" && (
        <svg viewBox="0 0 680 230" role="img" aria-label="Optical receiver block diagram">
          {[
            [20,"Fiber input"],[205,"Photodetector"],[390,"Preamplifier"],[555,"Output"]
          ].map(([x,label]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y="80" width="115" height="65" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+57} y="118" textAnchor="middle" fill={dark} fontSize="14">{label}</text>
            </g>
          ))}
          {[135,320,505].map(x => (
            <g key={x}>
              <path d={`M${x} 112 H${x+65}`} stroke={blue} strokeWidth="2.5"/>
              <path d={`M${x+55} 104 L${x+66} 112 L${x+55} 120`} stroke={blue} strokeWidth="2" fill="none"/>
            </g>
          ))}
          <text x="340" y="195" textAnchor="middle" fill={dark} fontSize="14">Optical input is detected and converted into electrical output</text>
        </svg>
      )}

      {type === "pin" && (
        <svg viewBox="0 0 680 250" role="img" aria-label="PIN photodiode structure">
          <rect x="120" y="70" width="130" height="110" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <rect x="250" y="70" width="180" height="110" fill="#FDE68A" stroke={blue} strokeWidth="2"/>
          <rect x="430" y="70" width="130" height="110" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <g fill={dark} fontSize="17" textAnchor="middle">
            <text x="185" y="130">P</text>
            <text x="340" y="130">Intrinsic</text>
            <text x="495" y="130">N</text>
          </g>
          <path d="M340 30 V65 M330 55 L340 65 L350 55" stroke="#15803D" strokeWidth="3" fill="none"/>
          <text x="340" y="22" fill={dark} fontSize="14" textAnchor="middle">Incident light</text>
          <text x="340" y="215" fill={dark} fontSize="14" textAnchor="middle">P-type | Intrinsic region | N-type</text>
        </svg>
      )}

      {type === "amplifier" && (
        <svg viewBox="0 0 680 250" role="img" aria-label="Optical amplifier">
          <rect x="25" y="95" width="130" height="60" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <rect x="275" y="95" width="150" height="60" rx="8" fill="#FDE68A" stroke="#B45309" strokeWidth="2"/>
          <rect x="525" y="95" width="130" height="60" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <g fill={dark} fontSize="14" textAnchor="middle">
            <text x="90" y="130">Optical input</text>
            <text x="350" y="130">EDFA</text>
            <text x="590" y="130">Amplified output</text>
            <text x="350" y="195">Pump laser supplies energy to the doped fiber</text>
          </g>
          <path d="M155 125 H275 M425 125 H525" stroke={blue} strokeWidth="3"/>
          <path d="M260 117 L276 125 L260 133 M510 117 L526 125 L510 133" stroke={blue} strokeWidth="2" fill="none"/>
          <path d="M350 220 V155" stroke="#15803D" strokeWidth="3"/>
          <path d="M342 170 L350 154 L358 170" stroke="#15803D" strokeWidth="2" fill="none"/>
        </svg>
      )}

      {type === "splicing" && (
        <svg viewBox="0 0 680 250" role="img" aria-label="Optical fiber splicing">
          <rect x="40" y="90" width="245" height="70" rx="30" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <rect x="395" y="90" width="245" height="70" rx="30" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <rect x="285" y="105" width="110" height="40" fill="#93C5FD" stroke={blue} strokeWidth="2"/>
          <path d="M285 125 H395" stroke="#1D4ED8" strokeWidth="4"/>
          <g fill={dark} fontSize="15" textAnchor="middle">
            <text x="165" y="65">Fiber A</text>
            <text x="515" y="65">Fiber B</text>
            <text x="340" y="195">Splice region</text>
            <text x="340" y="225">Accurate alignment reduces optical loss</text>
          </g>
        </svg>
      )}

      {type === "wdm" && (
        <svg viewBox="0 0 680 270" role="img" aria-label="Wavelength division multiplexing">
          <g fill={dark} fontSize="14">
            <text x="75" y="45">Input wavelengths</text>
            <text x="335" y="45" textAnchor="middle">Multiplexer</text>
            <text x="600" y="45" textAnchor="middle">Optical fiber</text>
          </g>
          <path d="M45 90 H235 M45 135 H235 M45 180 H235" stroke={blue} strokeWidth="3"/>
          <path d="M225 80 L245 135 L225 190" stroke={blue} strokeWidth="3" fill="none"/>
          <rect x="270" y="90" width="125" height="90" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <path d="M395 135 H625" stroke="#15803D" strokeWidth="5"/>
          <path d="M610 125 L626 135 L610 145" stroke="#15803D" strokeWidth="3" fill="none"/>
          <g fill={dark} fontSize="13">
            <text x="45" y="75">λ1</text>
            <text x="45" y="120">λ2</text>
            <text x="45" y="165">λ3</text>
            <text x="600" y="165" textAnchor="middle">Combined wavelengths</text>
          </g>
          <text x="340" y="225" fill={dark} fontSize="14" textAnchor="middle">Multiple optical channels share one fiber</text>
        </svg>
      )}

      <figcaption>
        Simplified conceptual diagram. Actual optical equipment and configurations vary with system design.
      </figcaption>
    </figure>
  );
}

function OpticalFiberCommunicationLesson() {
  const lesson = opticalFiberCommunicationLesson;
  const sections: any[] = lesson.sections;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item, index) => (
            <li key={index}><CheckCircle2 size={17} /> {item}</li>
          ))}
        </ul>
      </section>

      {sections.map(section => (
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs.map((paragraph: string, index: number) => (
            <p key={index}>{paragraph}</p>
          ))}

          {section.diagram && <OpticalFiberCommunicationDiagram type={section.diagram} />}

          {section.points && (
            <ul>
              {section.points.map((point: string, index: number) => <li key={index}>{point}</li>)}
            </ul>
          )}

          {section.formulas && section.formulas.map((formula: any, index: number) => (
            <div className="formula-box" key={index}>
              <strong>{formula.name}</strong>
              <div
                className="formula-math"
                dangerouslySetInnerHTML={{
                  __html: katex.renderToString(formula.expression, {
                    displayMode: true,
                    throwOnError: false
                  })
                }}
              />
              <small>{formula.explanation}</small>
            </div>
          ))}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading: string, index: number) => (
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row: string[], index: number) => (
                    <tr key={index}>
                      {row.map((cell: string, cellIndex: number) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example, index) => (
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step, stepIndex) => <li key={stepIndex}>{step}</li>)}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question, index) => <li key={index}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function ComputerNetworkDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Computer communication network diagram</div>

      {type === "components" && (
        <svg viewBox="0 0 700 270" role="img" aria-label="Computer network components">
          <rect x="270" y="95" width="160" height="70" rx="10" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="350" y="135" textAnchor="middle" fill={dark} fontSize="17">Switch</text>
          {[
            [40,20,"Computer A"],
            [490,20,"Computer B"],
            [40,190,"Server"],
            [490,190,"Printer"]
          ].map(([x,y,label]) => (
            <g key={String(label)}>
              <rect x={Number(x)} y={Number(y)} width="150" height="48" rx="7" fill="#F1F5F9" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+75} y={Number(y)+29} textAnchor="middle" fill={dark} fontSize="14">{label}</text>
            </g>
          ))}
          <path d="M190 44 L270 110 M490 44 L430 110 M190 214 L270 150 M490 214 L430 150" stroke={blue} strokeWidth="2.5"/>
        </svg>
      )}

      {type === "network-types" && (
        <svg viewBox="0 0 700 280" role="img" aria-label="PAN LAN MAN WAN network coverage">
          {[
            [25,"PAN","Personal devices"],
            [195,"LAN","Building or campus"],
            [365,"MAN","City or region"],
            [535,"WAN","Large geographical area"]
          ].map(([x,title,description]) => (
            <g key={String(title)}>
              <circle cx={Number(x)+65} cy="105" r="48" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <circle cx={Number(x)+65} cy="105" r="25" fill="#93C5FD" stroke={blue}/>
              <text x={Number(x)+65} y="111" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">{title}</text>
              <text x={Number(x)+65} y="190" textAnchor="middle" fill={dark} fontSize="12">{description}</text>
            </g>
          ))}
          <path d="M105 235 H595" stroke={blue} strokeWidth="2" strokeDasharray="6 5"/>
          <text x="350" y="260" textAnchor="middle" fill={dark} fontSize="13">Increasing geographical coverage →</text>
        </svg>
      )}

      {type === "topologies" && (
        <svg viewBox="0 0 720 390" role="img" aria-label="Network topology diagrams">
          <g>
            <text x="110" y="22" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Star</text>
            <path d="M110 100 L50 60 M110 100 L170 60 M110 100 L50 140 M110 100 L170 140" stroke={blue} strokeWidth="2"/>
            <rect x="92" y="82" width="36" height="36" rx="6" fill="#DBEAFE" stroke={blue}/>
            {[[50,60],[170,60],[50,140],[170,140]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#93C5FD" stroke={blue}/>)}
          </g>
          <g>
            <text x="350" y="22" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Bus</text>
            <path d="M270 100 H430" stroke={blue} strokeWidth="4"/>
            {[285,335,385,425].map(x=><g key={x}><path d={`M${x} 100 V65`} stroke={blue} strokeWidth="2"/><circle cx={x} cy="55" r="9" fill="#93C5FD" stroke={blue}/></g>)}
          </g>
          <g>
            <text x="590" y="22" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Ring</text>
            <path d="M590 55 L650 100 L590 145 L530 100 Z" fill="none" stroke={blue} strokeWidth="3"/>
            {[[590,55],[650,100],[590,145],[530,100]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#93C5FD" stroke={blue}/>)}
          </g>
          <g>
            <text x="180" y="210" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Mesh</text>
            <path d="M100 245 L180 220 L260 245 L140 300 L220 300 Z M100 245 L220 300 M180 220 L140 300 M180 220 L220 300 M260 245 L140 300" stroke={blue} strokeWidth="2" fill="none"/>
            {[[100,245],[180,220],[260,245],[140,300],[220,300]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="#93C5FD" stroke={blue}/>)}
          </g>
          <g>
            <text x="520" y="210" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Tree</text>
            <path d="M520 235 V260 M520 260 L455 300 M520 260 L585 300 M455 300 L425 335 M455 300 L485 335 M585 300 L555 335 M585 300 L615 335" stroke={blue} strokeWidth="2"/>
            {[[520,235],[455,300],[585,300],[425,335],[485,335],[555,335],[615,335]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="#93C5FD" stroke={blue}/>)}
          </g>
        </svg>
      )}

      {type === "communication-modes" && (
        <svg viewBox="0 0 700 230" role="img" aria-label="Simplex half duplex and full duplex communication">
          {[
            [25,"Simplex","A → B"],
            [250,"Half-duplex","A ↔ B (one at a time)"],
            [475,"Full-duplex","A ⇄ B (simultaneous)"]
          ].map(([x,title,label]) => (
            <g key={String(title)}>
              <rect x={Number(x)} y="35" width="195" height="150" rx="9" fill="#F1F5F9" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+97} y="65" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">{title}</text>
              <text x={Number(x)+97} y="125" textAnchor="middle" fill={blue} fontSize="17">{label}</text>
            </g>
          ))}
        </svg>
      )}

      {type === "osi" && (
        <svg viewBox="0 0 700 380" role="img" aria-label="Seven layers of the OSI model">
          {[
            "7  Application",
            "6  Presentation",
            "5  Session",
            "4  Transport",
            "3  Network",
            "2  Data Link",
            "1  Physical"
          ].map((label,index)=>(
            <g key={label}>
              <rect x="160" y={20+index*48} width="380" height="39" rx="5" fill={index<3?"#DBEAFE":index===3?"#BFDBFE":"#E2E8F0"} stroke={blue}/>
              <text x="350" y={45+index*48} textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">{label}</text>
            </g>
          ))}
          <text x="350" y="370" textAnchor="middle" fill={dark} fontSize="12">Seven-layer OSI reference architecture</text>
        </svg>
      )}

      {type === "tcpip" && (
        <svg viewBox="0 0 700 300" role="img" aria-label="Four layers of TCP IP model">
          {[
            ["Application","HTTP, DNS, SMTP"],
            ["Transport","TCP, UDP"],
            ["Internet","IP, ICMP"],
            ["Network Access","Ethernet, Wi-Fi"]
          ].map(([layer,example],index)=>(
            <g key={layer}>
              <rect x="110" y={20+index*65} width="480" height="52" rx="7" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x="220" y={51+index*65} textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">{layer}</text>
              <text x="450" y={51+index*65} textAnchor="middle" fill={dark} fontSize="14">{example}</text>
            </g>
          ))}
        </svg>
      )}

      {type === "comparison" && (
        <svg viewBox="0 0 700 360" role="img" aria-label="OSI and TCP IP model mapping">
          <g fill={dark} fontSize="15" fontWeight="bold" textAnchor="middle">
            <text x="190" y="22">OSI model</text>
            <text x="510" y="22">TCP/IP model</text>
          </g>
          {["Application","Presentation","Session","Transport","Network","Data Link","Physical"].map((label,index)=>(
            <g key={label}>
              <rect x="55" y={35+index*44} width="270" height="35" rx="4" fill="#DBEAFE" stroke={blue}/>
              <text x="190" y={58+index*44} textAnchor="middle" fill={dark} fontSize="13">{label}</text>
            </g>
          ))}
          {[
            ["Application",35,132],
            ["Transport",167,44],
            ["Internet",211,44],
            ["Network Access",255,88]
          ].map(([label,y,height])=>(
            <g key={String(label)}>
              <rect x="390" y={Number(y)} width="260" height={Number(height)} rx="5" fill="#BFDBFE" stroke={blue}/>
              <text x="520" y={Number(y)+Number(height)/2+5} textAnchor="middle" fill={dark} fontSize="14">{label}</text>
            </g>
          ))}
          <path d="M325 52 H385 M325 96 H385 M325 140 H385 M325 184 H385 M325 228 H385 M325 272 H385 M325 316 H385" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3"/>
        </svg>
      )}

      {type === "media" && (
        <svg viewBox="0 0 700 290" role="img" aria-label="Guided and unguided transmission media">
          <rect x="35" y="30" width="285" height="220" rx="10" fill="#F1F5F9" stroke={blue}/>
          <rect x="380" y="30" width="285" height="220" rx="10" fill="#F1F5F9" stroke={blue}/>
          <g fill={dark} fontSize="16" fontWeight="bold" textAnchor="middle">
            <text x="177" y="60">Guided media</text>
            <text x="522" y="60">Unguided media</text>
          </g>
          <g fill={dark} fontSize="14" textAnchor="middle">
            <text x="177" y="110">Twisted pair</text>
            <text x="177" y="155">Coaxial cable</text>
            <text x="177" y="200">Optical fiber</text>
            <text x="522" y="110">Radio waves</text>
            <text x="522" y="155">Microwaves</text>
            <text x="522" y="200">Infrared</text>
          </g>
          <path d="M85 118 Q115 85 145 118 T205 118 T265 118 M85 163 H265 M85 208 H265" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M440 110 Q470 75 500 110 T560 110 T620 110 M440 155 Q470 125 500 155 T560 155 T620 155 M440 200 Q470 170 500 200 T560 200 T620 200" stroke={blue} strokeWidth="2" fill="none"/>
        </svg>
      )}

      {type === "devices" && (
        <svg viewBox="0 0 700 310" role="img" aria-label="Networking devices and their connections">
          <rect x="265" y="25" width="170" height="55" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="350" y="58" textAnchor="middle" fill={dark} fontSize="16">Router</text>
          <rect x="265" y="130" width="170" height="55" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="350" y="163" textAnchor="middle" fill={dark} fontSize="16">Switch</text>
          {[
            [25,"Computer A"],[250,"Computer B"],[475,"Server"],[250,"Printer"]
          ].map(([x,label],index)=>(
            <g key={`${label}-${index}`}>
              <rect x={Number(x)} y={index===3?235:235} width="170" height="45" rx="7" fill="#F1F5F9" stroke={blue}/>
              <text x={Number(x)+85} y="263" textAnchor="middle" fill={dark} fontSize="14">{label}</text>
            </g>
          ))}
          <path d="M350 80 V130 M350 185 V210 M110 210 H560 M110 210 V235 M335 210 V235 M560 210 V235" stroke={blue} strokeWidth="2.5" fill="none"/>
        </svg>
      )}

      {type === "encapsulation" && (
        <svg viewBox="0 0 700 310" role="img" aria-label="Network data encapsulation">
          {[
            ["Application","Data"],
            ["Transport","Header | Data"],
            ["Network","Header | Segment"],
            ["Data Link","Header | Packet | Trailer"]
          ].map(([layer,data],index)=>(
            <g key={layer}>
              <text x="30" y={42+index*65} fill={dark} fontSize="14" fontWeight="bold">{layer}</text>
              <rect x="175" y={18+index*65} width={420} height="42" rx="5" fill="#DBEAFE" stroke={blue}/>
              <text x="385" y={45+index*65} textAnchor="middle" fill={dark} fontSize="14">{data}</text>
            </g>
          ))}
          <text x="385" y="300" textAnchor="middle" fill={dark} fontSize="13">Protocol information is added as data moves down the layers</text>
        </svg>
      )}

      <figcaption>
        Conceptual networking diagram. Actual network configurations depend on equipment, protocols and deployment requirements.
      </figcaption>
    </figure>
  );
}

function ComputerCommunicationNetworksLesson() {
  const lesson = computerCommunicationNetworksLesson;
  const sections: any[] = lesson.sections;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item,index)=>(
            <li key={index}><CheckCircle2 size={17}/>{item}</li>
          ))}
        </ul>
      </section>

      {sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs.map((paragraph:string,index:number)=>(
            <p key={index}>{paragraph}</p>
          ))}

          {section.diagram && <ComputerNetworkDiagram type={section.diagram}/>}

          {section.points && (
            <ul>
              {section.points.map((point:string,index:number)=><li key={index}>{point}</li>)}
            </ul>
          )}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading:string,index:number)=>(
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row:string[],index:number)=>(
                    <tr key={index}>
                      {row.map((cell:string,cellIndex:number)=>(
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example,index)=>(
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step,stepIndex)=><li key={stepIndex}>{step}</li>)}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item,index)=><li key={index}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question,index)=><li key={index}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function RoutingSecurityDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Routing and network security diagram</div>

      {type === "router" && (
        <svg viewBox="0 0 700 290" role="img" aria-label="Router forwarding packets between networks">
          <rect x="20" y="100" width="175" height="90" rx="9" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="107" y="135" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Source network</text>
          <text x="107" y="160" textAnchor="middle" fill={dark} fontSize="13">192.168.1.0/24</text>
          <rect x="260" y="85" width="180" height="120" rx="10" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="350" y="130" textAnchor="middle" fill={dark} fontSize="18" fontWeight="bold">Router</text>
          <text x="350" y="158" textAnchor="middle" fill={dark} fontSize="13">Routing table</text>
          <rect x="505" y="100" width="175" height="90" rx="9" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="592" y="135" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Destination</text>
          <text x="592" y="160" textAnchor="middle" fill={dark} fontSize="13">192.168.2.0/24</text>
          <path d="M195 145 H255 M440 145 H500" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M245 137 L255 145 L245 153 M490 137 L500 145 L490 153" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="350" y="250" textAnchor="middle" fill={dark} fontSize="14">Destination IP → Route lookup → Next-hop forwarding</text>
        </svg>
      )}

      {type === "table" && (
        <svg viewBox="0 0 700 260" role="img" aria-label="Illustrative routing table">
          <rect x="35" y="25" width="630" height="205" rx="8" fill="#F8FAFC" stroke={blue} strokeWidth="2"/>
          <rect x="35" y="25" width="630" height="43" rx="8" fill="#DBEAFE" stroke={blue}/>
          {["Destination","Next hop","Interface"].map((label,index)=>(
            <text key={label} x={135+index*215} y="52" textAnchor="middle" fill={dark} fontSize="14" fontWeight="bold">{label}</text>
          ))}
          {[
            ["192.168.1.0/24","Direct","G0/0"],
            ["192.168.2.0/24","192.168.1.1","G0/1"],
            ["10.0.0.0/8","10.0.0.1","G0/2"],
            ["0.0.0.0/0","192.168.1.254","G0/1"]
          ].map((row,index)=>(
            <g key={row[0]}>
              <path d={`M35 ${68+index*40} H665`} stroke="#CBD5E1"/>
              {row.map((cell,column)=>(
                <text key={column} x={135+column*215} y={94+index*40} textAnchor="middle" fill={dark} fontSize="13">{cell}</text>
              ))}
            </g>
          ))}
          <text x="350" y="249" textAnchor="middle" fill="#64748B" fontSize="11">Illustrative entries for explaining routing table fields</text>
        </svg>
      )}

      {type === "routing-types" && (
        <svg viewBox="0 0 700 260" role="img" aria-label="Static and dynamic routing comparison">
          <rect x="30" y="25" width="300" height="205" rx="10" fill="#F1F5F9" stroke={blue} strokeWidth="2"/>
          <rect x="370" y="25" width="300" height="205" rx="10" fill="#F1F5F9" stroke={blue} strokeWidth="2"/>
          <text x="180" y="60" textAnchor="middle" fill={dark} fontSize="17" fontWeight="bold">Static routing</text>
          <text x="520" y="60" textAnchor="middle" fill={dark} fontSize="17" fontWeight="bold">Dynamic routing</text>
          <rect x="105" y="90" width="150" height="45" rx="7" fill="#DBEAFE" stroke={blue}/>
          <text x="180" y="118" textAnchor="middle" fill={dark} fontSize="13">Administrator</text>
          <path d="M180 135 V165" stroke={blue} strokeWidth="2"/>
          <rect x="105" y="165" width="150" height="38" rx="6" fill="#BFDBFE" stroke={blue}/>
          <text x="180" y="190" textAnchor="middle" fill={dark} fontSize="13">Manual route</text>
          <g fill="#DBEAFE" stroke={blue}>
            <rect x="400" y="100" width="70" height="42" rx="6"/>
            <rect x="485" y="100" width="70" height="42" rx="6"/>
            <rect x="570" y="100" width="70" height="42" rx="6"/>
          </g>
          <g fill={dark} fontSize="12" textAnchor="middle">
            <text x="435" y="125">R1</text><text x="520" y="125">R2</text><text x="605" y="125">R3</text>
          </g>
          <path d="M470 121 H480 M555 121 H565 M435 150 L520 175 L605 150" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="520" y="205" textAnchor="middle" fill={dark} fontSize="12">Routers exchange route information</text>
        </svg>
      )}

      {type === "protocols" && (
        <svg viewBox="0 0 700 260" role="img" aria-label="Dynamic routing protocol categories">
          {[
            ["Distance-vector","RIP","Exchanges route distance information"],
            ["Link-state","OSPF","Builds topology information"],
            ["Path-vector","BGP","Uses path information between ASes"]
          ].map(([category,protocol,description],index)=>(
            <g key={protocol}>
              <rect x={20+index*230} y="35" width="210" height="180" rx="9" fill="#F1F5F9" stroke={blue} strokeWidth="2"/>
              <text x={125+index*230} y="70" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">{category}</text>
              <text x={125+index*230} y="112" textAnchor="middle" fill={blue} fontSize="23" fontWeight="bold">{protocol}</text>
              <foreignObject x={35+index*230} y="135" width="180" height="65">
                <div style={{fontSize:"12px",color:dark,textAlign:"center"}}>{description}</div>
              </foreignObject>
            </g>
          ))}
        </svg>
      )}

      {type === "ip" && (
        <svg viewBox="0 0 700 220" role="img" aria-label="IPv4 address divided into four octets">
          <text x="350" y="28" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Example IPv4 address: 192.168.1.10</text>
          {["192","168","1","10"].map((part,index)=>(
            <g key={part}>
              <rect x={55+index*150} y="65" width="125" height="70" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={117+index*150} y="108" textAnchor="middle" fill={dark} fontSize="23" fontWeight="bold">{part}</text>
              <text x={117+index*150} y="160" textAnchor="middle" fill={dark} fontSize="12">8 bits</text>
            </g>
          ))}
          <text x="350" y="200" textAnchor="middle" fill={dark} fontSize="13">4 octets × 8 bits = 32-bit IPv4 address</text>
        </svg>
      )}

      {type === "security" && (
        <svg viewBox="0 0 700 250" role="img" aria-label="Network security protection layers">
          <rect x="25" y="40" width="180" height="155" rx="10" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="115" y="85" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Network</text>
          <text x="115" y="112" textAnchor="middle" fill={dark} fontSize="13">Devices and data</text>
          <path d="M205 118 H260" stroke={blue} strokeWidth="3"/>
          <path d="M250 110 L260 118 L250 126" stroke={blue} strokeWidth="2" fill="none"/>
          <rect x="265" y="40" width="170" height="155" rx="10" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="350" y="85" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Security controls</text>
          <text x="350" y="115" textAnchor="middle" fill={dark} fontSize="13">Firewall</text>
          <text x="350" y="138" textAnchor="middle" fill={dark} fontSize="13">Authentication</text>
          <text x="350" y="161" textAnchor="middle" fill={dark} fontSize="13">Encryption</text>
          <path d="M435 118 H490" stroke={blue} strokeWidth="3"/>
          <path d="M480 110 L490 118 L480 126" stroke={blue} strokeWidth="2" fill="none"/>
          <rect x="495" y="40" width="180" height="155" rx="10" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="585" y="85" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Protected access</text>
          <text x="585" y="115" textAnchor="middle" fill={dark} fontSize="13">Authorized users</text>
          <text x="585" y="140" textAnchor="middle" fill={dark} fontSize="13">Secure services</text>
        </svg>
      )}

      {type === "cia" && (
        <svg viewBox="0 0 700 270" role="img" aria-label="Confidentiality integrity and availability">
          {[
            ["C","Confidentiality","Protect information"],
            ["I","Integrity","Preserve correctness"],
            ["A","Availability","Maintain access"]
          ].map(([letter,title,description],index)=>(
            <g key={letter}>
              <circle cx={130+index*220} cy="105" r="48" fill="#DBEAFE" stroke={blue} strokeWidth="3"/>
              <text x={130+index*220} y="116" textAnchor="middle" fill={blue} fontSize="34" fontWeight="bold">{letter}</text>
              <text x={130+index*220} y="185" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">{title}</text>
              <text x={130+index*220} y="210" textAnchor="middle" fill={dark} fontSize="12">{description}</text>
            </g>
          ))}
        </svg>
      )}

      {type === "firewall" && (
        <svg viewBox="0 0 700 250" role="img" aria-label="Firewall controlling network traffic">
          <rect x="20" y="75" width="160" height="100" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="100" y="118" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">External</text>
          <text x="100" y="143" textAnchor="middle" fill={dark} fontSize="14">Network</text>
          <rect x="265" y="45" width="170" height="160" rx="10" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="350" y="105" textAnchor="middle" fill={dark} fontSize="18" fontWeight="bold">Firewall</text>
          <text x="350" y="135" textAnchor="middle" fill={dark} fontSize="13">Security rules</text>
          <text x="350" y="160" textAnchor="middle" fill={dark} fontSize="13">Traffic inspection</text>
          <rect x="520" y="75" width="160" height="100" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="600" y="118" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Internal</text>
          <text x="600" y="143" textAnchor="middle" fill={dark} fontSize="14">Network</text>
          <path d="M180 125 H260 M435 125 H515" stroke={blue} strokeWidth="3"/>
          <path d="M250 117 L260 125 L250 133 M505 117 L515 125 L505 133" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="350" y="235" textAnchor="middle" fill={dark} fontSize="13">Traffic is allowed or denied according to configured policy</text>
        </svg>
      )}

      {type === "encryption" && (
        <svg viewBox="0 0 700 250" role="img" aria-label="Encryption and decryption process">
          <rect x="20" y="75" width="150" height="95" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="95" y="115" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Plaintext</text>
          <text x="95" y="140" textAnchor="middle" fill={dark} fontSize="13">Readable data</text>
          <rect x="215" y="75" width="120" height="95" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="275" y="115" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Encrypt</text>
          <text x="275" y="140" textAnchor="middle" fill={dark} fontSize="13">Key</text>
          <rect x="385" y="75" width="130" height="95" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="450" y="115" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Ciphertext</text>
          <text x="450" y="140" textAnchor="middle" fill={dark} fontSize="13">Protected data</text>
          <rect x="565" y="75" width="120" height="95" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="625" y="115" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Decrypt</text>
          <text x="625" y="140" textAnchor="middle" fill={dark} fontSize="13">Key</text>
          <path d="M170 122 H210 M335 122 H380 M515 122 H560" stroke={blue} strokeWidth="3"/>
          <text x="350" y="215" textAnchor="middle" fill={dark} fontSize="13">Encryption protects information while it is stored or transmitted</text>
        </svg>
      )}

      {type === "integrated" && (
        <svg viewBox="0 0 700 280" role="img" aria-label="Routing and security working together">
          <rect x="20" y="90" width="145" height="90" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="92" y="125" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Source</text>
          <text x="92" y="150" textAnchor="middle" fill={dark} fontSize="13">Network</text>
          <rect x="210" y="90" width="135" height="90" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="277" y="125" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Router</text>
          <text x="277" y="150" textAnchor="middle" fill={dark} fontSize="13">Path selection</text>
          <rect x="390" y="90" width="135" height="90" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="457" y="125" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Firewall</text>
          <text x="457" y="150" textAnchor="middle" fill={dark} fontSize="13">Traffic policy</text>
          <rect x="570" y="90" width="110" height="90" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="625" y="125" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Destination</text>
          <text x="625" y="150" textAnchor="middle" fill={dark} fontSize="13">Network</text>
          <path d="M165 135 H205 M345 135 H385 M525 135 H565" stroke={blue} strokeWidth="3"/>
          <path d="M195 127 L205 135 L195 143 M375 127 L385 135 L375 143 M555 127 L565 135 L555 143" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="350" y="230" textAnchor="middle" fill={dark} fontSize="14">Connectivity + traffic control + protected communication</text>
        </svg>
      )}

      <figcaption>
        Conceptual illustration of routing and security principles. Actual configurations depend on network design and equipment.
      </figcaption>
    </figure>
  );
}

function RoutingNetworkSecurityLesson() {
  const lesson = routingNetworkSecurityLesson;
  const sections: any[] = lesson.sections;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item,index)=>(
            <li key={index}><CheckCircle2 size={17}/>{item}</li>
          ))}
        </ul>
      </section>

      {sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs.map((paragraph:string,index:number)=>(
            <p key={index}>{paragraph}</p>
          ))}

          {section.diagram && <RoutingSecurityDiagram type={section.diagram}/>}

          {section.formula && (
            <div className="formula-box">
              {section.formula.map((item:any,index:number)=>(
                <div key={index}>
                  <span>{item.label}</span>
                  <div className="formula-math" dangerouslySetInnerHTML={{
                    __html: katex.renderToString(item.expression, { displayMode: true, throwOnError: false })
                  }} />
                </div>
              ))}
            </div>
          )}

          {section.points && (
            <ul>
              {section.points.map((point:string,index:number)=><li key={index}>{point}</li>)}
            </ul>
          )}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading:string,index:number)=>(
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row:string[],index:number)=>(
                    <tr key={index}>
                      {row.map((cell:string,cellIndex:number)=>(
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example,index)=>(
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step,stepIndex)=><li key={stepIndex}>{step}</li>)}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item,index)=><li key={index}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question,index)=><li key={index}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function RadarNavigationDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Radar and navigation system diagram</div>

      {type === "radar-basic" && (
        <svg viewBox="0 0 700 270" role="img" aria-label="Basic radar target detection">
          <rect x="25" y="90" width="155" height="90" rx="9" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="102" y="125" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Radar</text>
          <text x="102" y="150" textAnchor="middle" fill={dark} fontSize="13">Transmitter</text>
          <path d="M180 115 Q330 10 480 100" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M180 155 Q330 250 480 155" stroke="#64748B" strokeWidth="2" fill="none" strokeDasharray="6 4"/>
          <rect x="500" y="75" width="155" height="100" rx="9" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="577" y="118" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Target</text>
          <text x="577" y="143" textAnchor="middle" fill={dark} fontSize="13">Reflects signal</text>
          <text x="350" y="40" textAnchor="middle" fill={blue} fontSize="14">Transmitted electromagnetic wave</text>
          <text x="350" y="225" textAnchor="middle" fill={dark} fontSize="14">Reflected echo returns to the radar</text>
        </svg>
      )}

      {type === "radar-block" && (
        <svg viewBox="0 0 700 280" role="img" aria-label="Radar system block diagram">
          {[
            ["Transmitter",25],
            ["Duplexer",165],
            ["Antenna",305],
            ["Receiver",445],
            ["Processor",565]
          ].map(([label,x])=>(
            <g key={String(label)}>
              <rect x={Number(x)} y="80" width="110" height="70" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+55} y="120" textAnchor="middle" fill={dark} fontSize="13" fontWeight="bold">{label}</text>
            </g>
          ))}
          <path d="M135 115 H160 M275 115 H300 M415 115 H440 M555 115 H560" stroke={blue} strokeWidth="2.5"/>
          <path d="M152 108 L160 115 L152 122 M292 108 L300 115 L292 122 M432 108 L440 115 L432 122 M552 108 L560 115 L552 122" stroke={blue} strokeWidth="2" fill="none"/>
          <path d="M360 150 V205 H500 V150" stroke="#64748B" strokeWidth="2" fill="none" strokeDasharray="5 4"/>
          <text x="430" y="225" textAnchor="middle" fill={dark} fontSize="12">Received echo path</text>
          <path d="M620 150 V205" stroke={blue} strokeWidth="2"/>
          <rect x="555" y="205" width="125" height="45" rx="6" fill="#F1F5F9" stroke={blue}/>
          <text x="617" y="233" textAnchor="middle" fill={dark} fontSize="13">Display</text>
        </svg>
      )}

      {type === "radar-principle" && (
        <svg viewBox="0 0 700 270" role="img" aria-label="Radar transmission and echo reception">
          <circle cx="100" cy="135" r="45" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="100" y="140" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Radar</text>
          <rect x="535" y="95" width="120" height="80" rx="9" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="595" y="140" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Target</text>
          <path d="M150 110 H520" stroke={blue} strokeWidth="3"/>
          <path d="M510 102 L520 110 L510 118" stroke={blue} strokeWidth="2" fill="none"/>
          <path d="M520 160 H150" stroke="#64748B" strokeWidth="3" strokeDasharray="8 5"/>
          <path d="M160 152 L150 160 L160 168" stroke="#64748B" strokeWidth="2" fill="none"/>
          <text x="350" y="90" textAnchor="middle" fill={blue} fontSize="14">Transmitted signal</text>
          <text x="350" y="190" textAnchor="middle" fill={dark} fontSize="14">Reflected echo</text>
          <text x="350" y="240" textAnchor="middle" fill={dark} fontSize="13">Round-trip travel time is used to estimate range</text>
        </svg>
      )}

      {type === "range" && (
        <svg viewBox="0 0 700 240" role="img" aria-label="Radar round-trip range measurement">
          <circle cx="105" cy="115" r="42" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="105" y="120" textAnchor="middle" fill={dark} fontSize="14" fontWeight="bold">Radar</text>
          <rect x="545" y="75" width="120" height="80" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="605" y="120" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Target</text>
          <path d="M150 95 H535" stroke={blue} strokeWidth="3"/>
          <path d="M525 87 L535 95 L525 103" stroke={blue} strokeWidth="2" fill="none"/>
          <path d="M535 135 H150" stroke="#64748B" strokeWidth="2.5" strokeDasharray="7 4"/>
          <path d="M160 127 L150 135 L160 143" stroke="#64748B" strokeWidth="2" fill="none"/>
          <text x="350" y="78" textAnchor="middle" fill={blue} fontSize="13">Outgoing path = R</text>
          <text x="350" y="160" textAnchor="middle" fill={dark} fontSize="13">Returning path = R</text>
          <text x="350" y="215" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Total distance travelled = 2R</text>
        </svg>
      )}

      {type === "radar-types" && (
        <svg viewBox="0 0 700 260" role="img" aria-label="Radar waveform types">
          <g>
            <text x="175" y="28" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Pulse radar</text>
            <path d="M35 125 H315 M45 125 V55 H80 V125 H130 V55 H165 V125 H215 V55 H250 V125" stroke={blue} strokeWidth="2.5" fill="none"/>
            <text x="175" y="165" textAnchor="middle" fill={dark} fontSize="13">Short pulses separated by intervals</text>
          </g>
          <g>
            <text x="520" y="28" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Continuous-wave radar</text>
            <path d="M375 90 Q395 45 415 90 T455 90 T495 90 T535 90 T575 90 T615 90 T655 90" stroke={blue} strokeWidth="2.5" fill="none"/>
            <text x="520" y="165" textAnchor="middle" fill={dark} fontSize="13">Continuous transmitted waveform</text>
          </g>
          <path d="M35 195 H665" stroke="#CBD5E1" strokeWidth="1"/>
          <text x="350" y="225" textAnchor="middle" fill={dark} fontSize="13">Different waveforms support different radar measurements</text>
        </svg>
      )}

      {type === "tracking" && (
        <svg viewBox="0 0 700 260" role="img" aria-label="Radar target tracking">
          <path d="M90 190 Q250 15 470 75" stroke={blue} strokeWidth="2.5" fill="none" strokeDasharray="7 5"/>
          <path d="M470 75 L458 70 L463 84" stroke={blue} strokeWidth="2" fill="none"/>
          {[[110,170],[245,105],[380,67],[510,80]].map(([x,y],index)=>(
            <g key={index}>
              <circle cx={x} cy={y} r="12" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={x} y={y+4} textAnchor="middle" fill={dark} fontSize="10">{index+1}</text>
            </g>
          ))}
          <text x="350" y="225" textAnchor="middle" fill={dark} fontSize="14">Successive measurements update the estimated target track</text>
        </svg>
      )}

      {type === "sonar" && (
        <svg viewBox="0 0 700 270" role="img" aria-label="Sonar underwater detection">
          <path d="M20 70 Q90 55 160 70 T300 70 T440 70 T580 70 T700 70" stroke="#64748B" strokeWidth="2" fill="none"/>
          <rect x="45" y="75" width="140" height="55" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="115" y="108" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Sonar vessel</text>
          <path d="M185 120 Q320 160 490 190" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M475 180 L490 190 L473 194" stroke={blue} strokeWidth="2" fill="none"/>
          <path d="M490 190 Q350 235 185 145" stroke="#64748B" strokeWidth="2.5" fill="none" strokeDasharray="7 4"/>
          <path d="M198 143 L185 145 L194 157" stroke="#64748B" strokeWidth="2" fill="none"/>
          <path d="M450 205 Q500 175 550 205 T650 205" stroke={dark} strokeWidth="3" fill="none"/>
          <text x="340" y="145" textAnchor="middle" fill={blue} fontSize="13">Sound wave</text>
          <text x="350" y="250" textAnchor="middle" fill={dark} fontSize="13">Underwater object reflects an acoustic signal</text>
        </svg>
      )}

      {type === "sonar-principle" && (
        <svg viewBox="0 0 700 250" role="img" aria-label="Active sonar range measurement">
          <rect x="35" y="70" width="145" height="85" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="107" y="105" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Transducer</text>
          <text x="107" y="130" textAnchor="middle" fill={dark} fontSize="13">Transmit / receive</text>
          <rect x="520" y="70" width="145" height="85" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="592" y="118" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Object</text>
          <path d="M180 90 H515" stroke={blue} strokeWidth="3"/>
          <path d="M505 82 L515 90 L505 98" stroke={blue} strokeWidth="2" fill="none"/>
          <path d="M515 135 H180" stroke="#64748B" strokeWidth="2.5" strokeDasharray="7 4"/>
          <path d="M190 127 L180 135 L190 143" stroke="#64748B" strokeWidth="2" fill="none"/>
          <text x="350" y="65" textAnchor="middle" fill={blue} fontSize="13">Transmitted sound</text>
          <text x="350" y="165" textAnchor="middle" fill={dark} fontSize="13">Returned echo</text>
          <text x="350" y="220" textAnchor="middle" fill={dark} fontSize="14">Range = sound speed × round-trip time / 2</text>
        </svg>
      )}

      {type === "gps" && (
        <svg viewBox="0 0 700 280" role="img" aria-label="GPS satellites communicating with a receiver">
          {[
            [150,65,"Satellite 1"],
            [350,35,"Satellite 2"],
            [550,65,"Satellite 3"]
          ].map(([x,y,label])=>(
            <g key={String(label)}>
              <rect x={Number(x)-35} y={Number(y)-15} width="70" height="35" rx="6" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)} y={Number(y)+7} textAnchor="middle" fill={dark} fontSize="11">{label}</text>
              <path d={`M${x} ${Number(y)+22} L350 205`} stroke={blue} strokeWidth="1.8" strokeDasharray="5 4"/>
            </g>
          ))}
          <rect x="275" y="200" width="150" height="55" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="350" y="233" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">GPS receiver</text>
          <text x="350" y="278" textAnchor="middle" fill={dark} fontSize="12">Receives satellite navigation signals</text>
        </svg>
      )}

      {type === "gps-segments" && (
        <svg viewBox="0 0 700 290" role="img" aria-label="Three GPS architecture segments">
          {[
            ["Space Segment","Satellite constellation",25],
            ["Control Segment","Ground monitoring stations",255],
            ["User Segment","GPS receivers",485]
          ].map(([title,description,x])=>(
            <g key={String(title)}>
              <rect x={Number(x)} y="65" width="190" height="150" rx="10" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
              <text x={Number(x)+95} y="110" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">{title}</text>
              <text x={Number(x)+95} y="150" textAnchor="middle" fill={dark} fontSize="13">{description}</text>
            </g>
          ))}
          <path d="M215 140 H250 M445 140 H480" stroke={blue} strokeWidth="2.5"/>
          <path d="M240 132 L250 140 L240 148 M470 132 L480 140 L470 148" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="350" y="260" textAnchor="middle" fill={dark} fontSize="13">Satellite signals and ground control support user positioning</text>
        </svg>
      )}

      {type === "trilateration" && (
        <svg viewBox="0 0 700 300" role="img" aria-label="GPS trilateration concept">
          <circle cx="250" cy="130" r="95" fill="#DBEAFE" fillOpacity="0.25" stroke={blue} strokeWidth="2"/>
          <circle cx="410" cy="130" r="95" fill="#BFDBFE" fillOpacity="0.25" stroke={blue} strokeWidth="2"/>
          <circle cx="330" cy="75" r="95" fill="#93C5FD" fillOpacity="0.18" stroke={blue} strokeWidth="2"/>
          <circle cx="330" cy="130" r="7" fill={blue}/>
          <text x="330" y="158" textAnchor="middle" fill={dark} fontSize="13" fontWeight="bold">Receiver</text>
          <text x="160" y="32" textAnchor="middle" fill={dark} fontSize="12">Satellite 1</text>
          <text x="500" y="32" textAnchor="middle" fill={dark} fontSize="12">Satellite 2</text>
          <text x="330" y="15" textAnchor="middle" fill={dark} fontSize="12">Satellite 3</text>
          <text x="350" y="270" textAnchor="middle" fill={dark} fontSize="13">Distances from known satellite positions constrain receiver location</text>
        </svg>
      )}
    </figure>
  );
}

function RadarNavigationSystemsLesson() {
  const lesson = radarNavigationSystemsLesson;
  const sections: any[] = lesson.sections;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item,index)=>(
            <li key={index}><CheckCircle2 size={17}/>{item}</li>
          ))}
        </ul>
      </section>

      {sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs.map((paragraph:string,index:number)=>(
            <p key={index}>{paragraph}</p>
          ))}

          {section.diagram && <RadarNavigationDiagram type={section.diagram}/>}

          {section.formula && (
            <div className="formula-box">
              {section.formula.map((item:any,index:number)=>(
                <div key={index}>
                  <span>{item.label}</span>
                  <div className="formula-math" dangerouslySetInnerHTML={{
                    __html: katex.renderToString(item.expression, { displayMode: true, throwOnError: false })
                  }} />
                </div>
              ))}
            </div>
          )}

          {section.points && (
            <ul>
              {section.points.map((point:string,index:number)=><li key={index}>{point}</li>)}
            </ul>
          )}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading:string,index:number)=>(
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row:string[],index:number)=>(
                    <tr key={index}>
                      {row.map((cell:string,cellIndex:number)=>(
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example,index)=>(
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step,stepIndex)=><li key={stepIndex}>{step}</li>)}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item,index)=><li key={index}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question,index)=><li key={index}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function InformationTheoryDiagram({ type }: { type: string }) {
  const blue = "#3157C8";
  const dark = "#334155";

  return (
    <figure className="technical-figure">
      <div className="technical-figure-heading">Information theory and error-control diagram</div>

      {type === "entropy" && (
        <svg viewBox="0 0 700 260" role="img" aria-label="Information source and entropy">
          <rect x="25" y="70" width="150" height="90" rx="9" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="100" y="108" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Source</text>
          <text x="100" y="133" textAnchor="middle" fill={dark} fontSize="13">Symbols</text>
          <path d="M175 115 H245" stroke={blue} strokeWidth="2.5"/>
          <path d="M235 107 L245 115 L235 123" stroke={blue} strokeWidth="2" fill="none"/>
          <rect x="250" y="70" width="190" height="90" rx="9" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="345" y="108" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Probability</text>
          <text x="345" y="133" textAnchor="middle" fill={dark} fontSize="13">Distribution</text>
          <path d="M440 115 H510" stroke={blue} strokeWidth="2.5"/>
          <path d="M500 107 L510 115 L500 123" stroke={blue} strokeWidth="2" fill="none"/>
          <rect x="515" y="70" width="160" height="90" rx="9" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="595" y="108" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Entropy</text>
          <text x="595" y="133" textAnchor="middle" fill={dark} fontSize="13">Average information</text>
          <text x="350" y="220" textAnchor="middle" fill={dark} fontSize="14">Entropy measures the uncertainty of the source</text>
        </svg>
      )}

      {type === "binary-entropy" && (
        <svg viewBox="0 0 700 300" role="img" aria-label="Binary entropy curve">
          <path d="M70 235 V35 M70 235 H640" stroke={dark} strokeWidth="2" fill="none"/>
          <path d="M70 235 Q130 130 210 75 Q350 15 490 75 Q570 130 640 235" stroke={blue} strokeWidth="3" fill="none"/>
          <path d="M350 35 V235" stroke="#94A3B8" strokeDasharray="5 4"/>
          <path d="M70 75 H640" stroke="#CBD5E1" strokeDasharray="4 4"/>
          <circle cx="350" cy="35" r="5" fill={blue}/>
          <g fill={dark} fontSize="12">
            <text x="60" y="252">0</text>
            <text x="340" y="252">0.5</text>
            <text x="630" y="252">1</text>
            <text x="25" y="40">1</text>
            <text x="350" y="280" textAnchor="middle">Probability p</text>
            <text x="18" y="150" transform="rotate(-90 18 150)" textAnchor="middle">Entropy (bits)</text>
          </g>
          <text x="375" y="24" fill={blue} fontSize="13">Maximum entropy = 1 bit</text>
        </svg>
      )}

      {type === "source-coding" && (
        <svg viewBox="0 0 700 260" role="img" aria-label="Source coding process">
          <rect x="25" y="70" width="150" height="90" rx="9" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="100" y="105" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Source data</text>
          <text x="100" y="130" textAnchor="middle" fill={dark} fontSize="13">Original symbols</text>
          <rect x="270" y="70" width="160" height="90" rx="9" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="350" y="105" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Encoder</text>
          <text x="350" y="130" textAnchor="middle" fill={dark} fontSize="13">Compression</text>
          <rect x="525" y="70" width="150" height="90" rx="9" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="600" y="105" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Encoded data</text>
          <text x="600" y="130" textAnchor="middle" fill={dark} fontSize="13">Compact code</text>
          <path d="M175 115 H265 M430 115 H520" stroke={blue} strokeWidth="2.5"/>
          <path d="M255 107 L265 115 L255 123 M510 107 L520 115 L510 123" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="350" y="220" textAnchor="middle" fill={dark} fontSize="14">The objective is efficient representation without losing information</text>
        </svg>
      )}

      {type === "communication-channel" && (
        <svg viewBox="0 0 700 280" role="img" aria-label="Digital communication channel affected by noise">
          <rect x="20" y="85" width="145" height="80" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="92" y="118" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Transmitter</text>
          <text x="92" y="140" textAnchor="middle" fill={dark} fontSize="12">Encoded data</text>
          <rect x="275" y="85" width="150" height="80" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="350" y="118" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Channel</text>
          <text x="350" y="140" textAnchor="middle" fill={dark} fontSize="12">Signal propagation</text>
          <rect x="535" y="85" width="145" height="80" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="607" y="118" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Receiver</text>
          <text x="607" y="140" textAnchor="middle" fill={dark} fontSize="12">Decoded data</text>
          <path d="M165 125 H270 M425 125 H530" stroke={blue} strokeWidth="2.5"/>
          <path d="M260 117 L270 125 L260 133 M520 117 L530 125 L520 133" stroke={blue} strokeWidth="2" fill="none"/>
          <path d="M350 25 V78" stroke="#64748B" strokeWidth="2" strokeDasharray="5 4"/>
          <text x="350" y="18" textAnchor="middle" fill={dark} fontSize="13">Noise and interference</text>
          <text x="350" y="225" textAnchor="middle" fill={dark} fontSize="14">The receiver must recover information despite channel impairments</text>
        </svg>
      )}

      {type === "capacity" && (
        <svg viewBox="0 0 700 260" role="img" aria-label="Channel capacity and communication rate">
          <path d="M80 210 H640" stroke={dark} strokeWidth="2"/>
          <path d="M80 210 V30" stroke={dark} strokeWidth="2"/>
          <rect x="100" y="60" width="500" height="145" rx="6" fill="#DBEAFE" fillOpacity="0.45" stroke={blue} strokeDasharray="6 4"/>
          <path d="M100 205 H600 V60" stroke={blue} strokeWidth="2.5" fill="none"/>
          <path d="M100 60 H600" stroke="#64748B" strokeWidth="2" strokeDasharray="5 4"/>
          <text x="350" y="48" textAnchor="middle" fill={blue} fontSize="14" fontWeight="bold">Channel capacity C</text>
          <text x="350" y="125" textAnchor="middle" fill={dark} fontSize="15">Reliable rates below capacity</text>
          <text x="350" y="238" textAnchor="middle" fill={dark} fontSize="13">Information rate increases →</text>
          <text x="20" y="120" transform="rotate(-90 20 120)" textAnchor="middle" fill={dark} fontSize="13">Theoretical limit</text>
        </svg>
      )}

      {type === "coding-comparison" && (
        <svg viewBox="0 0 700 280" role="img" aria-label="Source coding and channel coding">
          <rect x="20" y="90" width="125" height="75" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="82" y="120" textAnchor="middle" fill={dark} fontSize="14" fontWeight="bold">Source</text>
          <text x="82" y="142" textAnchor="middle" fill={dark} fontSize="12">Information</text>
          <rect x="190" y="90" width="145" height="75" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="262" y="120" textAnchor="middle" fill={dark} fontSize="14" fontWeight="bold">Source coding</text>
          <text x="262" y="142" textAnchor="middle" fill={dark} fontSize="12">Compression</text>
          <rect x="380" y="90" width="145" height="75" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="452" y="120" textAnchor="middle" fill={dark} fontSize="14" fontWeight="bold">Channel coding</text>
          <text x="452" y="142" textAnchor="middle" fill={dark} fontSize="12">Redundancy</text>
          <rect x="570" y="90" width="110" height="75" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="625" y="120" textAnchor="middle" fill={dark} fontSize="14" fontWeight="bold">Channel</text>
          <text x="625" y="142" textAnchor="middle" fill={dark} fontSize="12">Transmission</text>
          <path d="M145 127 H185 M335 127 H375 M525 127 H565" stroke={blue} strokeWidth="2.5"/>
          <path d="M175 119 L185 127 L175 135 M365 119 L375 127 L365 135 M555 119 L565 127 L555 135" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="262" y="205" textAnchor="middle" fill={dark} fontSize="13">Reduces redundancy</text>
          <text x="452" y="205" textAnchor="middle" fill={dark} fontSize="13">Adds redundancy</text>
        </svg>
      )}

      {type === "transmission-errors" && (
        <svg viewBox="0 0 700 250" role="img" aria-label="Single bit and burst transmission errors">
          <g fill={dark} fontSize="14" fontWeight="bold">
            <text x="35" y="40">Transmitted bits</text>
            <text x="35" y="120">Single-bit error</text>
            <text x="35" y="205">Burst error</text>
          </g>
          {["1","0","1","1","0","0","1","0"].map((bit,index)=>(
            <g key={index}>
              <rect x={235+index*45} y="20" width="36" height="35" rx="4" fill="#DBEAFE" stroke={blue}/>
              <text x={253+index*45} y="43" textAnchor="middle" fill={dark} fontSize="14">{bit}</text>
            </g>
          ))}
          {["1","0","0","1","0","0","1","0"].map((bit,index)=>(
            <g key={index}>
              <rect x={235+index*45} y="100" width="36" height="35" rx="4" fill={index===2?"#FDE68A":"#DBEAFE"} stroke={index===2?"#D97706":blue}/>
              <text x={253+index*45} y="123" textAnchor="middle" fill={dark} fontSize="14">{bit}</text>
            </g>
          ))}
          {["1","0","0","0","1","1","1","0"].map((bit,index)=>(
            <g key={index}>
              <rect x={235+index*45} y="185" width="36" height="35" rx="4" fill={index>=2&&index<=5?"#FDE68A":"#DBEAFE"} stroke={index>=2&&index<=5?"#D97706":blue}/>
              <text x={253+index*45} y="208" textAnchor="middle" fill={dark} fontSize="14">{bit}</text>
            </g>
          ))}
        </svg>
      )}

      {type === "parity" && (
        <svg viewBox="0 0 700 230" role="img" aria-label="Parity bit added to data">
          <text x="350" y="35" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Example: data 1011 with even parity</text>
          {["1","0","1","1","1"].map((bit,index)=>(
            <g key={index}>
              <rect x={135+index*90} y="75" width="65" height="65" rx="6" fill={index===4?"#BFDBFE":"#DBEAFE"} stroke={blue} strokeWidth="2"/>
              <text x={167+index*90} y="115" textAnchor="middle" fill={dark} fontSize="23" fontWeight="bold">{bit}</text>
              <text x={167+index*90} y="160" textAnchor="middle" fill={dark} fontSize="11">{index===4?"Parity":"Data"}</text>
            </g>
          ))}
          <text x="350" y="205" textAnchor="middle" fill={dark} fontSize="13">Total number of 1s = 4, which is even</text>
        </svg>
      )}

      {type === "checksum" && (
        <svg viewBox="0 0 700 260" role="img" aria-label="Checksum calculation and verification">
          <rect x="20" y="80" width="150" height="90" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="95" y="115" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Data words</text>
          <text x="95" y="140" textAnchor="middle" fill={dark} fontSize="12">Input data</text>
          <rect x="210" y="80" width="150" height="90" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="285" y="115" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Checksum</text>
          <text x="285" y="140" textAnchor="middle" fill={dark} fontSize="12">Calculation</text>
          <rect x="400" y="80" width="130" height="90" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="465" y="115" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Transmit</text>
          <text x="465" y="140" textAnchor="middle" fill={dark} fontSize="12">Data + value</text>
          <rect x="570" y="80" width="110" height="90" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="625" y="115" textAnchor="middle" fill={dark} fontSize="14" fontWeight="bold">Verify</text>
          <text x="625" y="140" textAnchor="middle" fill={dark} fontSize="12">Receiver</text>
          <path d="M170 125 H205 M360 125 H395 M530 125 H565" stroke={blue} strokeWidth="2.5"/>
          <text x="350" y="220" textAnchor="middle" fill={dark} fontSize="13">Receiver checks the calculated value for possible corruption</text>
        </svg>
      )}

      {type === "crc" && (
        <svg viewBox="0 0 700 270" role="img" aria-label="CRC encoding and verification">
          <rect x="25" y="70" width="145" height="90" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="97" y="108" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Data bits</text>
          <text x="97" y="133" textAnchor="middle" fill={dark} fontSize="13">Input sequence</text>
          <rect x="210" y="70" width="155" height="90" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="287" y="108" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Modulo-2</text>
          <text x="287" y="133" textAnchor="middle" fill={dark} fontSize="13">Division</text>
          <rect x="405" y="70" width="125" height="90" rx="8" fill="#DBEAFE" stroke={blue} strokeWidth="2"/>
          <text x="467" y="108" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Remainder</text>
          <text x="467" y="133" textAnchor="middle" fill={dark} fontSize="13">CRC bits</text>
          <rect x="565" y="70" width="110" height="90" rx="8" fill="#BFDBFE" stroke={blue} strokeWidth="2"/>
          <text x="620" y="108" textAnchor="middle" fill={dark} fontSize="15" fontWeight="bold">Codeword</text>
          <text x="620" y="133" textAnchor="middle" fill={dark} fontSize="12">Data + CRC</text>
          <path d="M170 115 H205 M365 115 H400 M530 115 H560" stroke={blue} strokeWidth="2.5"/>
          <path d="M195 107 L205 115 L195 123 M390 107 L400 115 L390 123 M550 107 L560 115 L550 123" stroke={blue} strokeWidth="2" fill="none"/>
          <text x="350" y="220" textAnchor="middle" fill={dark} fontSize="13">Receiver divides the received codeword by the same generator</text>
          <text x="350" y="245" textAnchor="middle" fill={dark} fontSize="12">Zero remainder indicates that the CRC check passes</text>
        </svg>
      )}

      {type === "hamming-distance" && (
        <svg viewBox="0 0 700 230" role="img" aria-label="Hamming distance between binary codewords">
          <text x="350" y="35" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Hamming distance example</text>
          {["1","0","1","1","0"].map((bit,index)=>(
            <g key={index}>
              <rect x={160+index*75} y="65" width="55" height="45" rx="5" fill="#DBEAFE" stroke={blue}/>
              <text x={187+index*75} y="94" textAnchor="middle" fill={dark} fontSize="19">{bit}</text>
            </g>
          ))}
          {["1","1","0","1","0"].map((bit,index)=>(
            <g key={index}>
              <rect x={160+index*75} y="135" width="55" height="45" rx="5" fill={index===1||index===2?"#FDE68A":"#DBEAFE"} stroke={index===1||index===2?"#D97706":blue}/>
              <text x={187+index*75} y="164" textAnchor="middle" fill={dark} fontSize="19">{bit}</text>
            </g>
          ))}
          <text x="350" y="215" textAnchor="middle" fill={dark} fontSize="14">Two positions differ, so the Hamming distance is 2</text>
        </svg>
      )}

      {type === "hamming-code" && (
        <svg viewBox="0 0 700 270" role="img" aria-label="Hamming code parity bit positions">
          <text x="350" y="30" textAnchor="middle" fill={dark} fontSize="16" fontWeight="bold">Illustrative Hamming code bit positions</text>
          {Array.from({length:12},(_,index)=>index+1).map(position=>{
            const parity = [1,2,4,8].includes(position);
            return (
              <g key={position}>
                <rect x={25+(position-1)*54} y="65" width="46" height="58" rx="5" fill={parity?"#BFDBFE":"#DBEAFE"} stroke={blue}/>
                <text x={48+(position-1)*54} y="88" textAnchor="middle" fill={dark} fontSize="13" fontWeight="bold">{parity?"P"+position:"D"}</text>
                <text x={48+(position-1)*54} y="109" textAnchor="middle" fill={dark} fontSize="11">{position}</text>
              </g>
            );
          })}
          <text x="350" y="165" textAnchor="middle" fill={dark} fontSize="14">Parity positions are powers of two: 1, 2, 4, 8, ...</text>
          <text x="350" y="205" textAnchor="middle" fill={dark} fontSize="13">Other positions contain data bits</text>
          <text x="350" y="238" textAnchor="middle" fill={dark} fontSize="12">The syndrome helps identify a single-bit error position</text>
        </svg>
      )}
    </figure>
  );
}

function InformationTheoryErrorControlLesson() {
  const lesson = informationTheoryErrorControlLesson;
  const sections: any[] = lesson.sections;

  return (
    <>
      <section className="lesson-section">
        <h2>Lesson Overview</h2>
        <p>{lesson.introduction}</p>
        <p><strong>Study time:</strong> {lesson.duration}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning Objectives</h2>
        <ul className="objective-list">
          {lesson.objectives.map((item,index)=>(
            <li key={index}><CheckCircle2 size={17}/>{item}</li>
          ))}
        </ul>
      </section>

      {sections.map(section=>(
        <section className="lesson-section" key={section.id}>
          <h2>{section.title}</h2>

          {section.paragraphs.map((paragraph:string,index:number)=>(
            <p key={index}>{paragraph}</p>
          ))}

          {section.diagram && <InformationTheoryDiagram type={section.diagram}/>}

          {section.formula && (
            <div className="formula-box">
              {section.formula.map((item:any,index:number)=>(
                <div key={index}>
                  <span>{item.label}</span>
                  <div className="formula-math" dangerouslySetInnerHTML={{
                    __html: katex.renderToString(item.expression, { displayMode: true, throwOnError: false })
                  }} />
                </div>
              ))}
            </div>
          )}

          {section.points && (
            <ul>
              {section.points.map((point:string,index:number)=><li key={index}>{point}</li>)}
            </ul>
          )}

          {section.table && (
            <div className="responsive-table">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((heading:string,index:number)=>(
                      <th key={index}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row:string[],index:number)=>(
                    <tr key={index}>
                      {row.map((cell:string,cellIndex:number)=>(
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <section className="lesson-section">
        <h2>Worked Examples</h2>
        {lesson.workedExamples.map((example,index)=>(
          <div className="example-box" key={index}>
            <h3>{example.title}</h3>
            <p><strong>Problem:</strong> {example.problem}</p>
            <ol>
              {example.steps.map((step,stepIndex)=><li key={stepIndex}>{step}</li>)}
            </ol>
            <p><strong>Answer:</strong> {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="lesson-section">
        <h2>Quick Revision</h2>
        <ul>
          {lesson.quickRevision.map((item,index)=><li key={index}>{item}</li>)}
        </ul>
      </section>

      <section className="lesson-section">
        <h2>Important Examination Questions</h2>
        <ol>
          {lesson.importantQuestions.map((question,index)=><li key={index}>{question}</li>)}
        </ol>
      </section>
    </>
  );
}
function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const parts = path.split("/").filter(Boolean);

  if (parts[0] === "subjects" && parts[1]) {
    const subject = eceCurriculum.find(s => s.code === parts[1]);
    if (!subject) return <HomePage />;

    if (parts[2] === "units" && parts[3] && parts[4] === "lessons" && parts[5]) {
      const unit = subject.units.find(u => u.id === parts[3]);
      const concept = unit?.concepts.find(c => c.id === parts[5]);
      if (unit && concept) {
        return <LessonPage subject={subject} unit={unit} concept={concept} />;
      }
    }

    return <SubjectPage subject={subject} />;
  }

  return <HomePage />;
}

export default App;





































