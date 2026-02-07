import React, { useState } from 'react';

const Valentine = () => {
  const [response, setResponse] = useState('');
  const [noPosition, setNoPosition] = useState({ top: '0px', left: '0px' });

  const handleYes = () => {
    setResponse('Yayyy! 💖 You just made my day 🥰');
  };

  const moveNoButton = () => {
    const randomTop = Math.floor(Math.random() * 200) - 100;
    const randomLeft = Math.floor(Math.random() * 200) - 100;

    setNoPosition({
      top: `${randomTop}px`,
      left: `${randomLeft}px`,
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>❤️ Will You Be My Valentine? ❤️</h2>

        <p style={styles.question}>Will you be my Valentine? 💌</p>

        <div style={styles.buttonContainer}>
          <button style={styles.yesButton} onClick={handleYes}>
            YES 💕
          </button>

          <button
            style={{ ...styles.noButton, ...noPosition }}
            onMouseEnter={moveNoButton}
          >
            NO 🙃
          </button>
        </div>

        {response && <p style={styles.response}>{response}</p>}
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100vh',
    backgroundColor: '#fff0f5',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Arial',
  },
  card: {
    position: 'relative',
    background: '#fff',
    padding: '30px',
    borderRadius: '12px',
    textAlign: 'center',
    width: '350px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
  },
  heading: { color: '#e63946' },
  question: { fontSize: '18px', fontWeight: 'bold' },
  buttonContainer: { marginTop: '20px', position: 'relative' },
  yesButton: {
    backgroundColor: '#e63946',
    color: '#fff',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '20px',
    cursor: 'pointer',
    marginRight: '10px',
  },
  noButton: {
    position: 'relative',
    backgroundColor: '#adb5bd',
    color: '#fff',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '20px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  response: {
    marginTop: '20px',
    fontWeight: 'bold',
  },
};

export default Valentine;
