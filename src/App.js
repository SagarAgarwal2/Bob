import { useState } from 'react';
import './App.css';
import AboutSection from './components/AboutSection/AboutSection';
import AuctionDashboard from './components/AuctionDashboard/AuctionDashboard';
import ContactSection from './components/ContactSection/ContactSection';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import ParticipantsSection from './components/ParticipantsSection/ParticipantsSection';

function App() {
  const [teamVotes, setTeamVotes] = useState({
    'Byte Busters': 45,
    'Ruby Renegades': 38,
    'Python Pioneers': 52,
    'Java Jesters': 29,
    'Code Commanders': 41,
    'Syntax Samurai': 33,
    'Data Mavericks': 47,
    'Quantum Coders': 36,
    'Logic Luminaries': 42
  });

  const [userVoted, setUserVoted] = useState(null);
  const [showVotePopup, setShowVotePopup] = useState(false);
  const [votePopupData, setVotePopupData] = useState(null);

  const handleVote = (teamName) => {
    if (userVoted) {
      setVotePopupData({
        type: 'error',
        title: 'Already Voted!',
        message: `You already voted for ${userVoted}! You can only vote once per day.`,
        teamName: userVoted,
        icon: '⚠️'
      });
      setShowVotePopup(true);
      return;
    }

    setTeamVotes(prev => ({
      ...prev,
      [teamName]: prev[teamName] + 1
    }));
    setUserVoted(teamName);

    setVotePopupData({
      type: 'success',
      title: 'Vote Successful!',
      message: `Your vote has been cast for ${teamName}! Thank you for participating in the Battle of Bytes community.`,
      teamName: teamName,
      icon: '✅'
    });
    setShowVotePopup(true);
  };

  const closeVotePopup = () => {
    setShowVotePopup(false);
    setVotePopupData(null);
  };

  const handleBid = () => {
    const newBid = currentBid + 100;
    const bidders = ['Code Commanders', 'Python Pioneers', 'Byte Busters', 'Data Mavericks'];
    const randomBidder = bidders[Math.floor(Math.random() * bidders.length)];

    setCurrentBid(newBid);
    setBidderName(randomBidder);
    alert(`🔥 New bid placed! $${newBid} by ${randomBidder}`);
  };
  return (
    <div className="App">
      <Header />

      <main className="main-content" role="main">
        <HeroSection />
        <AboutSection />
        <ParticipantsSection />

        {/* Image Gallery Section */}
        <section id="gallery" className="section" style={{ padding: '4rem 0' }}>
          <div className="container">
            <h2 className="section-title">Event Gallery</h2>
            <p className="section-description">Relive the excitement of the Battle of Bytes Auction through our photo gallery</p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
              marginTop: '3rem'
            }}>
              {/* Real Images from Assets */}
              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1rem',
                boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                textAlign: 'center'
              }}>
                <img
                  src="assets\DSC03723.JPG"
                  alt="Champions 2023 Trophy"
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}
                />
                <h3 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>Highlights</h3>
                <p style={{ color: '#6c757d' }}>Starting of event</p>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1rem',
                boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                textAlign: 'center'
              }}>
                <img
                  src="/assets/DSC03824.JPG"
                  alt="Champions Trophy"
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'contain',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}
                />
                <h3 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>Champions Trophy</h3>
                <p style={{ color: '#6c757d' }}>The full view of the prestigious Battle of Bytes trophy</p>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1rem',
                boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                textAlign: 'center'
              }}>
                <img
                  src="/assets/WhatsApp Image 2025-11-01 at 16.25.28_cae3b9b3.jpg"
                  alt="Auction activity"
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}
                />
                <h3 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>Auction Activity</h3>
                <p style={{ color: '#6c757d' }}>Active bidding session during the event</p>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1rem',
                boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                textAlign: 'center'
              }}>
                <img
                  src="/assets/WhatsApp Image 2025-11-01 at 16.26.05_8fe1e96a.jpg"
                  alt="Auction proceedings"
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}
                />
                <h3 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>Auction Proceedings</h3>
                <p style={{ color: '#6c757d' }}>Intense auction proceedings in action</p>
              </div>

              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1rem',
                boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                textAlign: 'center'
              }}>
                <img
                  src="/assets/WhatsApp Image 2025-11-01 at 16.25.40_3a6a4d75.jpg"
                  alt="Event venue"
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}
                />
                <h3 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>Event Venue</h3>
                <p style={{ color: '#6c757d' }}>The venue setup for the Battle of Bytes auction</p>
              </div>


            </div>
          </div>
        </section>

        {/* Live Auction Dashboard Section */}
        <AuctionDashboard />

        {/* Polls Section */}
        <section id="polls" className="section" style={{ padding: '4rem 0', background: 'var(--bg-primary)' }}>
          <div className="container">
            <h2 className="section-title" style={{ color: 'var(--text-primary)' }}>Team Polls & Predictions</h2>
            <p className="section-description" style={{ color: 'var(--text-secondary)' }}>Vote for your favorite teams and make predictions about the winners!</p>

            {/* Live Poll Stats */}
            <div style={{
              background: 'var(--gradient-cosmic)',
              color: 'white',
              padding: '2rem',
              borderRadius: '12px',
              marginBottom: '3rem',
              textAlign: 'center',
              boxShadow: '0 0 30px rgba(236, 72, 153, 0.3)',
              border: '1px solid rgba(236, 72, 153, 0.3)'
            }}>
              <h3 style={{ marginBottom: '1rem', color: 'white' }}>🔥 Live Voting Results</h3>
              <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem' }}>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>363</div>
                  <div>Total Votes Cast</div>
                </div>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>9</div>
                  <div>Teams Competing</div>
                </div>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>24hrs</div>
                  <div>Voting Period</div>
                </div>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem',
              marginTop: '3rem'
            }}>
              {[
                { name: 'Byte Busters', color: '#e94560' },
                { name: 'Ruby Renegades', color: '#dc2626' },
                { name: 'Python Pioneers', color: '#3b82f6' },
                { name: 'Java Jesters', color: '#f59e0b' },
                { name: 'Code Commanders', color: '#10b981' },
                { name: 'Syntax Samurai', color: '#8b5cf6' },
                { name: 'Data Mavericks', color: '#ef4444' },
                { name: 'Quantum Coders', color: '#06b6d4' },
                { name: 'Logic Luminaries', color: '#f97316' }
              ].map(team => (
                <div key={team.name} style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  padding: '2rem',
                  textAlign: 'center',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  border: '1px solid rgba(236, 72, 153, 0.2)',
                  backdropFilter: 'blur(10px)'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: team.color,
                    margin: '0 auto 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '1.5rem',
                    fontWeight: 'bold'
                  }}>
                    {team.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{team.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{teamVotes[team.name]} votes</p>

                  {/* Vote Progress Bar */}
                  <div style={{
                    background: '#e9ecef',
                    borderRadius: '10px',
                    height: '8px',
                    marginBottom: '1rem',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      background: team.color,
                      height: '100%',
                      width: `${(teamVotes[team.name] / Math.max(...Object.values(teamVotes))) * 100}%`,
                      transition: 'width 0.3s ease'
                    }}></div>
                  </div>

                  <button
                    className="btn btn-primary"
                    style={{
                      width: '100%',
                      background: userVoted === team.name ? '#28a745' : (userVoted ? '#6c757d' : '#007bff'),
                      cursor: userVoted && userVoted !== team.name ? 'not-allowed' : 'pointer',
                      opacity: userVoted && userVoted !== team.name ? 0.6 : 1
                    }}
                    onClick={() => handleVote(team.name)}
                    disabled={userVoted && userVoted !== team.name}
                  >
                    {userVoted === team.name ? '✅ Voted' : 'Vote'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hall of Fame Section - Temporary Simple Version */}
        <section id="hall-of-fame" className="section" style={{ padding: '4rem 0', background: 'var(--bg-primary)' }}>
          <div className="container">
            <h2 className="section-title text-gradient-cosmic" style={{ color: 'var(--text-primary)' }}>
              🏆 Hall of Fame - 2023
            </h2>
            <p className="section-description" style={{ color: 'var(--text-secondary)' }}>
              Celebrating the champions of Battle of Bytes 2023 - our inaugural tournament winners
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '2rem',
              marginTop: '3rem'
            }}>
              {/* 1st Place - Champion */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '2rem',
                border: '2px solid rgba(255, 215, 0, 0.5)',
                backdropFilter: 'blur(15px)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 10px gold)' }}>🏆</div>

                {/* Team Photo */}
                <div style={{
                  width: '100%',
                  height: '200px',
                  marginBottom: '1rem',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <img
                    src="assets/WhatsApp Image 2025-11-01 at 16.57.06_fc2c6459.jpg"
                    alt="1st Place Champions - Battle of Bytes 2023 Trophy Ceremony"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onError={(e) => {
                      console.log('Image failed to load:', e.target.src);
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(135deg, #ffd700, #ffed4e)',
                    display: 'none',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    color: '#1a1a2e',
                    textAlign: 'center',
                    padding: '1rem'
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🏆</div>
                    <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>1st Place Champions</div>
                    <div style={{ fontSize: '0.8rem' }}>Battle of Bytes 2023</div>
                  </div>
                </div>

                <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.3rem' }}>Champions</h3>
                <p style={{ color: '#ffd700', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '1rem', fontWeight: 'bold' }}>🥇 1st Place - 2023</p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  marginBottom: '1rem',
                  padding: '1rem',
                  background: 'rgba(255, 215, 0, 0.1)',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 215, 0, 0.3)'
                }}>
                  <div>
                    <div style={{ color: '#ffd700', fontWeight: 'bold', fontSize: '1.4rem' }}>1st</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>POSITION</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.2rem' }}>2023</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>YEAR</div>
                  </div>
                </div>

                <button style={{
                  background: 'linear-gradient(135deg, #ffd700, #ffed4e)',
                  color: '#1a1a2e',
                  border: 'none',
                  padding: '0.75rem 1rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  width: '100%',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 15px rgba(255, 215, 0, 0.3)'
                }}>
                  🏆 Champions
                </button>
              </div>

              {/* 2nd Place - Runner Up */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '2rem',
                border: '2px solid rgba(192, 192, 192, 0.5)',
                backdropFilter: 'blur(15px)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 10px silver)' }}>🥈</div>

                {/* Team Photo */}
                <div style={{
                  width: '100%',
                  height: '200px',
                  marginBottom: '1rem',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <img
                    src="/assets/WhatsApp Image 2025-11-01 at 16.57.29_99ee4743.jpg"
                    alt="2nd Place Runner Up - Battle of Bytes 2023"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(135deg, #c0c0c0, #e8e8e8)',
                    display: 'none',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem'
                  }}>🥈</div>
                </div>

                <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.3rem' }}>Runner Up</h3>
                <p style={{ color: '#c0c0c0', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '1rem', fontWeight: 'bold' }}>🥈 2nd Place - 2023</p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  marginBottom: '1rem',
                  padding: '1rem',
                  background: 'rgba(192, 192, 192, 0.1)',
                  borderRadius: '8px',
                  border: '1px solid rgba(192, 192, 192, 0.3)'
                }}>
                  <div>
                    <div style={{ color: '#c0c0c0', fontWeight: 'bold', fontSize: '1.4rem' }}>2nd</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>POSITION</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.2rem' }}>2023</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>YEAR</div>
                  </div>
                </div>

                <button style={{
                  background: 'linear-gradient(135deg, #c0c0c0, #e8e8e8)',
                  color: '#1a1a2e',
                  border: 'none',
                  padding: '0.75rem 1rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  width: '100%',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 15px rgba(192, 192, 192, 0.3)'
                }}>
                  🥈 Runner Up
                </button>
              </div>

              {/* 3rd Place - Third Place */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '2rem',
                border: '2px solid rgba(205, 127, 50, 0.5)',
                backdropFilter: 'blur(15px)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 10px #cd7f32)' }}>🥉</div>

                {/* Team Photo */}
                <div style={{
                  width: '100%',
                  height: '200px',
                  marginBottom: '1rem',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <img
                    src="/assets/WhatsApp Image 2025-11-01 at 16.57.44_03157dc1.jpg"
                    alt="3rd Place Third Place - Battle of Bytes 2023"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(135deg, #cd7f32, #daa520)',
                    display: 'none',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem'
                  }}>🥉</div>
                </div>

                <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.3rem' }}>Third Place</h3>
                <p style={{ color: '#cd7f32', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '1rem', fontWeight: 'bold' }}>🥉 3rd Place - 2023</p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  marginBottom: '1rem',
                  padding: '1rem',
                  background: 'rgba(205, 127, 50, 0.1)',
                  borderRadius: '8px',
                  border: '1px solid rgba(205, 127, 50, 0.3)'
                }}>
                  <div>
                    <div style={{ color: '#cd7f32', fontWeight: 'bold', fontSize: '1.4rem' }}>3rd</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>POSITION</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.2rem' }}>2023</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>YEAR</div>
                  </div>
                </div>

                <button style={{
                  background: 'linear-gradient(135deg, #cd7f32, #daa520)',
                  color: '#1a1a2e',
                  border: 'none',
                  padding: '0.75rem 1rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  width: '100%',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 15px rgba(205, 127, 50, 0.3)'
                }}>
                  🥉 Third Place
                </button>
              </div>
            </div>

            {/* Legacy Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem',
              marginTop: '3rem',
              padding: '2rem',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(236, 72, 153, 0.2)'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--text-cosmic)', marginBottom: '0.5rem', textShadow: '0 0 20px rgba(236, 72, 153, 0.5)' }}>2023</div>
                <div style={{ color: 'var(--text-secondary)' }}>Inaugural Year</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--text-cosmic)', marginBottom: '0.5rem', textShadow: '0 0 20px rgba(236, 72, 153, 0.5)' }}>3</div>
                <div style={{ color: 'var(--text-secondary)' }}>Top Teams</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--text-cosmic)', marginBottom: '0.5rem', textShadow: '0 0 20px rgba(236, 72, 153, 0.5)' }}>50+</div>
                <div style={{ color: 'var(--text-secondary)' }}>Participants</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3remext-secondary)' }}>Problems Solved</div>
              </div>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />

      {/* Vote Popup Modal */}
      {showVotePopup && votePopupData && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}>
          <div style={{
            background: votePopupData.type === 'success'
              ? 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))'
              : 'linear-gradient(135deg, var(--error-color), var(--primary-color))',
            borderRadius: '20px',
            padding: '2rem',
            maxWidth: '400px',
            width: '100%',
            textAlign: 'center',
            border: `2px solid ${votePopupData.type === 'success' ? 'var(--success-color)' : 'var(--error-color)'}`,
            boxShadow: votePopupData.type === 'success'
              ? '0 20px 40px rgba(34, 197, 94, 0.3)'
              : '0 20px 40px rgba(239, 68, 68, 0.3)',
            position: 'relative',
            animation: 'popupSlideIn 0.3s ease-out'
          }}>
            {/* Close Button */}
            <button
              onClick={closeVotePopup}
              style={{
                position: 'absolute',
                top: '10px',
                right: '15px',
                background: 'none',
                border: 'none',
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '1.5rem',
                cursor: 'pointer',
                padding: '5px',
                borderRadius: '50%',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'rgba(255, 255, 255, 0.7)';
              }}
            >
              ×
            </button>

            {/* Icon */}
            <div style={{
              fontSize: '4rem',
              marginBottom: '1rem',
              filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))'
            }}>
              {votePopupData.icon}
            </div>

            {/* Title */}
            <h3 style={{
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
            }}>
              {votePopupData.title}
            </h3>

            {/* Team Name Badge */}
            <div style={{
              display: 'inline-block',
              background: votePopupData.type === 'success'
                ? 'rgba(34, 197, 94, 0.2)'
                : 'rgba(239, 68, 68, 0.2)',
              border: `1px solid ${votePopupData.type === 'success' ? 'var(--success-color)' : 'var(--error-color)'}`,
              borderRadius: '25px',
              padding: '0.5rem 1.5rem',
              marginBottom: '1rem',
              backdropFilter: 'blur(5px)'
            }}>
              <span style={{
                color: votePopupData.type === 'success' ? 'var(--success-color)' : 'var(--error-color)',
                fontWeight: 'bold',
                fontSize: '1.1rem'
              }}>
                {votePopupData.teamName}
              </span>
            </div>

            {/* Message */}
            <p style={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '1rem',
              lineHeight: '1.5',
              marginBottom: '2rem',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
            }}>
              {votePopupData.message}
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                onClick={closeVotePopup}
                style={{
                  background: votePopupData.type === 'success'
                    ? 'var(--success-color)'
                    : 'var(--error-color)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 2rem',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
                }}
              >
                {votePopupData.type === 'success' ? 'Awesome!' : 'Got it!'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;