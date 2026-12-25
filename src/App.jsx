
import React, { useState, useRef, useEffect } from 'react'
import './index.css'

const tracks = [
  { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Starboy', artist: 'The Weeknd', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'One Dance', artist: 'Drake', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 4, title: 'Lovely', artist: 'Billie Eilish', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 5, title: 'Heat Waves', artist: 'Glass Animals', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: 6, title: 'Another Love', artist: 'Tom Odell', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
  { id: 7, title: 'Night Changes', artist: 'One Direction', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
  { id: 8, title: 'Perfect', artist: 'Ed Sheeran', image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' }
]

const mixes = [
  { title: 'Премьера', subtitle: 'Новые релизы', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600' },
  { title: 'Танцевальный микс', subtitle: 'Для хорошего настроения', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600' },
  { title: 'Моя волна', subtitle: 'Музыка под тебя', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600' },
  { title: 'Популярное', subtitle: 'Главные хиты', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600' }
]

function App() {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [liked, setLiked] = useState([])
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('Главная')
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(70)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef(null)

  const track = tracks[current]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.play().catch(() => setPlaying(false))
    } else {
      audio.pause()
    }
  }, [playing, current])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const update = () => {
      setProgress(audio.currentTime || 0)
      setDuration(audio.duration || 0)
    }

    audio.addEventListener('timeupdate', update)
    audio.addEventListener('loadedmetadata', update)
    audio.addEventListener('ended', nextTrack)

    return () => {
      audio.removeEventListener('timeupdate', update)
      audio.removeEventListener('loadedmetadata', update)
      audio.removeEventListener('ended', nextTrack)
    }
  }, [current])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100
  }, [volume])

  const playTrack = (index) => {
    if (index === current) {
      setPlaying(!playing)
    } else {
      setCurrent(index)
      setPlaying(true)
    }
  }

  function nextTrack() {
    setCurrent(prev => (prev + 1) % tracks.length)
    setPlaying(true)
  }

  function prevTrack() {
    if (audioRef.current?.currentTime > 3) {
      audioRef.current.currentTime = 0
    } else {
      setCurrent(prev => (prev - 1 + tracks.length) % tracks.length)
      setPlaying(true)
    }
  }

  const toggleLike = (id) => {
    setLiked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return '0:00'
    return `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`
  }

  const filteredTracks = tracks.filter(item =>
    `${item.title} ${item.artist}`.toLowerCase().includes(query.toLowerCase())
  )

  const nav = [
    { icon: '⌂', title: 'Главная' },
    { icon: '⌕', title: 'Поиск' },
    { icon: '♫', title: 'Моя коллекция' }
  ]

  return (
    <div className="app">
      <audio ref={audioRef} src={track.audio} />

      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">Я</span>
          <span>Музыка</span>
        </div>

        <div className="nav-links">
          {nav.map(item => (
            <button
              key={item.title}
              className={active === item.title ? 'nav-item active' : 'nav-item'}
              onClick={() => setActive(item.title)}
            >
              <span>{item.icon}</span>
              {item.title}
            </button>
          ))}
        </div>

        <div className="sidebar-divider" />

        <p className="side-heading">МОЯ МУЗЫКА</p>

        <button className="nav-item" onClick={() => setActive('Плейлисты')}>
          <span>▤</span> Плейлисты
        </button>
        <button className="nav-item" onClick={() => setActive('Любимые')}>
          <span>♡</span> Любимые треки
        </button>
        <button className="nav-item" onClick={() => setActive('Альбомы')}>
          <span>▣</span> Альбомы
        </button>
        <button className="nav-item" onClick={() => setActive('Исполнители')}>
          <span>♬</span> Исполнители
        </button>

        <div className="plus-card">
          <div className="plus-logo">Я <span>+</span></div>
          <h3>Яндекс Плюс</h3>
          <p>Музыка без ограничений и рекламы</p>
          <button>Попробовать</button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="history-buttons">
            <button onClick={() => setActive('Главная')}>‹</button>
            <button onClick={() => setActive('Главная')}>›</button>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              placeholder="Трек, альбом, исполнитель"
              value={query}
              onChange={e => {
                setQuery(e.target.value)
                setActive('Поиск')
              }}
            />
            {query && <button onClick={() => setQuery('')}>✕</button>}
          </div>

          <button className="profile">B</button>
        </header>

        <div className="content">
          {active === 'Поиск' && query ? (
            <section>
              <h1>Результаты поиска</h1>
              <p className="muted">Найдено: {filteredTracks.length}</p>
              <div className="track-list">
                {filteredTracks.map(item => {
                  const index = tracks.findIndex(t => t.id === item.id)
                  return (
                    <div className="track-row" key={item.id}>
                      <img src={item.image} alt="" />
                      <div className="track-info">
                        <strong>{item.title}</strong>
                        <span>{item.artist}</span>
                      </div>
                      <button className="like-btn" onClick={() => toggleLike(item.id)}>
                        {liked.includes(item.id) ? '♥' : '♡'}
                      </button>
                      <button className="play-small" onClick={() => playTrack(index)}>
                        {current === index && playing ? 'Ⅱ' : '▶'}
                      </button>
                    </div>
                  )
                })}
              </div>
            </section>
          ) : active === 'Моя коллекция' || active === 'Любимые' ? (
            <section>
              <h1>Любимые треки ♡</h1>
              <div className="track-list">
                {tracks.filter(item => liked.includes(item.id)).map(item => {
                  const index = tracks.findIndex(t => t.id === item.id)
                  return (
                    <div className="track-row" key={item.id}>
                      <img src={item.image} alt="" />
                      <div className="track-info">
                        <strong>{item.title}</strong>
                        <span>{item.artist}</span>
                      </div>
                      <button className="play-small" onClick={() => playTrack(index)}>▶</button>
                    </div>
                  )
                })}
                {liked.length === 0 && <p className="muted">Здесь пока нет любимых треков. Добавляй музыку сердечком.</p>}
              </div>
            </section>
          ) : active !== 'Главная' ? (
            <section>
              <h1>{active}</h1>
              <p className="muted">Выбери музыку из каталога.</p>
              <div className="track-list">
                {tracks.map((item, index) => (
                  <div className="track-row" key={item.id}>
                    <img src={item.image} alt="" />
                    <div className="track-info">
                      <strong>{item.title}</strong>
                      <span>{item.artist}</span>
                    </div>
                    <button className="play-small" onClick={() => playTrack(index)}>▶</button>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <>
              <section className="welcome">
                <div>
                  <span className="eyebrow">ТВОЯ МУЗЫКА</span>
                  <h1>Музыка<br />твоего настроения.</h1>
                  <p>Открой для себя новые треки и любимых исполнителей.</p>
                  <button className="yellow-btn" onClick={() => playTrack(0)}>
                    ▶ Слушать музыку
                  </button>
                </div>
                <div className="hero-art">
                  <div className="hero-disc">
                    <div className="disc-center">Я</div>
                  </div>
                  <div className="hero-glow" />
                </div>
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Добрый день</h2>
                    <p className="muted">Подборки специально для тебя</p>
                  </div>
                  <span className="view-all">Все подборки →</span>
                </div>

                <div className="mix-grid">
                  {mixes.map((item, index) => (
                    <div className="mix-card" key={item.title} onClick={() => playTrack(index)}>
                      <img src={item.image} alt="" />
                      <div className="mix-overlay">
                        <h3>{item.title}</h3>
                        <p>{item.subtitle}</p>
                      </div>
                      <button className="mix-play">▶</button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Популярные треки</h2>
                    <p className="muted">То, что сейчас слушают</p>
                  </div>
                  <span className="view-all">Смотреть все →</span>
                </div>

                <div className="track-list">
                  {tracks.map((item, index) => (
                    <div className="track-row" key={item.id}>
                      <div className="track-cover">
                        <img src={item.image} alt="" />
                        <button onClick={() => playTrack(index)}>
                          {current === index && playing ? 'Ⅱ' : '▶'}
                        </button>
                      </div>
                      <div className="track-info">
                        <strong>{item.title}</strong>
                        <span>{item.artist}</span>
                      </div>
                      <button className="like-btn" onClick={() => toggleLike(item.id)}>
                        {liked.includes(item.id) ? '♥' : '♡'}
                      </button>
                      <span className="track-duration">♫</span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      <footer className="player">
        <div className="player-track">
          <img src={track.image} alt="" />
          <div className="player-info">
            <strong>{track.title}</strong>
            <span>{track.artist}</span>
          </div>
          <button className="player-like" onClick={() => toggleLike(track.id)}>
            {liked.includes(track.id) ? '♥' : '♡'}
          </button>
        </div>

        <div className="player-center">
          <div className="player-controls">
            <button className="secondary-control">⇄</button>
            <button onClick={prevTrack}>⏮</button>
            <button className="main-play" onClick={() => setPlaying(!playing)}>
              {playing ? 'Ⅱ' : '▶'}
            </button>
            <button onClick={nextTrack}>⏭</button>
            <button className="secondary-control">↻</button>
          </div>

          <div className="progress-row">
            <span>{formatTime(progress)}</span>
            <input
              type="range"
              min="0"
              max={duration || 100}
              value={progress}
              onChange={e => {
                if (audioRef.current) audioRef.current.currentTime = Number(e.target.value)
              }}
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="player-extra">
          <button>☷</button>
          <button>♬</button>
          <span>◖</span>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={e => setVolume(Number(e.target.value))}
          />
        </div>
      </footer>
    </div>
  )
}

export default App
