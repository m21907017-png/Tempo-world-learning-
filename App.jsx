
import React, { useEffect, useMemo, useState } from 'react';
import Auth from './Auth.jsx';
import { supabase } from './supabaseClient.js';

const courses = [
  { id: 1, title: 'Introduction to Software Engineering', category: 'Software Engineering', level: 'Beginner', access: 'Free', lessons: 12, description: 'Understand programming foundations and how software applications are built.' },
  { id: 2, title: 'Artificial Intelligence Fundamentals', category: 'Artificial Intelligence', level: 'Beginner', access: 'Free', lessons: 10, description: 'Explore AI concepts, practical uses and responsible development.' },
  { id: 3, title: 'Machine Learning with Python', category: 'Machine Learning', level: 'Advanced', access: 'Premium', lessons: 18, description: 'Learn data preparation, model training and evaluation.' },
  { id: 4, title: 'Digital Marketing Essentials', category: 'Digital Marketing', level: 'Beginner', access: 'Free', lessons: 9, description: 'Build skills in content, social media, SEO and analytics.' },
  { id: 5, title: 'Full-Stack Web Development', category: 'Software Engineering', level: 'Advanced', access: 'Premium', lessons: 24, description: 'Build modern web applications from front end to back end.' },
  { id: 6, title: 'Prompt Engineering and AI Tools', category: 'Artificial Intelligence', level: 'Beginner', access: 'Premium', lessons: 8, description: 'Use AI tools effectively and design better prompts.' }
];

export default function App() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [session, setSession] = useState(null);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) console.error(error.message);
      setSession(data?.session ?? null);
    });

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, newSession) => {
        setSession(newSession);
        if (newSession) setShowAuth(false);
      });

    return () => subscription.unsubscribe();
  }, []);

  const categories = [
    'All',
    'Software Engineering',
    'Artificial Intelligence',
    'Machine Learning',
    'Digital Marketing'
  ];

  const visible = useMemo(() => courses.filter(c =>
    (filter === 'All' || c.category === filter) &&
    (c.title + (c.description || '') + c.category)
      .toLowerCase()
      .includes(search.toLowerCase())
  ), [filter, search]);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) alert(error.message);
    else setSession(null);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-mark">T</span> tempo
        </a>

        <nav>
          <a href="#courses">Explore courses</a>
          <a href="#about">About</a>
        </nav>

        {session ? (
          <div>
            <span>
              {session.user.email}
            </span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <button
            className="nav-cta"
            onClick={() => setShowAuth(!showAuth)}
          >
            {showAuth ? 'Close' : 'Login / Register'}
          </button>
        )}
      </header>

      {showAuth && !session && (
        <Auth />
      )}

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              YOUR LEARNING JOURNEY STARTS HERE
            </span>
            <h1>Learn skills.<br/><span>Build your future.</span></h1>
            <p>
              Practical learning in software engineering,
              artificial intelligence, machine learning and
              digital marketing — at your pace.
            </p>
            <a className="primary-btn" href="#courses">
              Explore courses <span>→</span>
            </a>
            <div className="hero-note">
              <span className="dot"></span>
              Free and premium learning paths
            </div>
          </div>

          <div className="hero-art">
            <div className="orb orb-one"></div>
            <div className="orb orb-two"></div>
            <div className="learning-card">
              <div className="code-top">
                <i></i><i></i><i></i><b>tempo.learn()</b>
              </div>
              <div className="code-lines">
                <span></span><span></span><span></span>
                <span></span><span></span>
              </div>
              <div className="progress-label">
                Your next skill starts here
              </div>
              <div className="progress"><i></i></div>
            </div>
            <div className="floating-tag">✦ Learn by doing</div>
          </div>
        </section>

        <section className="stats">
          <div><strong>04</strong><span>Learning fields</span></div>
          <div><strong>All levels</strong><span>Beginner to advanced</span></div>
          <div><strong>Flexible</strong><span>Learn at your pace</span></div>
        </section>

        <section className="courses-section" id="courses">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CHOOSE YOUR PATH</span>
              <h2>Explore courses</h2>
              <p>Start with a free course or unlock premium learning.</p>
            </div>
            <div className="search-wrap">
              <span>⌕</span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search courses"
              />
            </div>
          </div>

          <div className="filters">
            {categories.map(c => (
              <button
                key={c}
                className={filter === c ? 'active' : ''}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="course-grid">
            {visible.map(c => (
              <article className="course-card" key={c.id}>
                <div className={'course-icon icon-' + (c.id % 4)}>
                  {['⌘','✧','▦','↗','⌘','✦'][c.id - 1]}
                </div>
                <div className="course-meta">
                  <span>{c.category}</span>
                  <b className={c.access === 'Free' ? 'free' : 'premium'}>
                    {c.access}
                  </b>
                </div>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <div className="course-footer">
                  <span>{c.level} · {c.lessons} lessons</span>
                  <button onClick={() => setSelected(c)}>
                    View course →
                  </button>
                </div>
              </article>
            ))}
          </div>

          {visible.length === 0 && (
            <p className="empty">
              No courses match your search. Try another keyword.
            </p>
          )}
        </section>

        <section className="about" id="about">
          <div>
            <span className="eyebrow">ABOUT TEMPO</span>
            <h2>Progress, one lesson at a time.</h2>
          </div>
          <p>
            Tempo is being built to make technology and digital
            skills easier to learn. Learn at your own pace.
          </p>
        </section>
      </main>

      <footer>
        <a className="brand" href="#">
          <span className="brand-mark">T</span> tempo
        </a>
        <span>© {new Date().getFullYear()} Tempo Learning. Keep learning.</span>
      </footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>×</button>
            <span className="eyebrow">{selected.category}</span>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <div className="modal-detail">
              {selected.level} · {selected.lessons} lessons · {selected.access}
            </div>
            <p className="notice">
              Course lessons will be connected in the next development stage.
            </p>
            <button className="primary-btn" onClick={() => setSelected(null)}>
              Back to courses
            </button>
          </div>
        </div>
      )}
    </div>
  );
            }
