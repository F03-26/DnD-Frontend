import React from 'react';

const XPBar = ({ xp, minXp, maxXp, current_level, next_level }) => {
  const percent = Math.min(Math.max((xp - minXp) / (maxXp - minXp), 0), 1) * 100;

  return (
    <div style={{
      color: 'white',
      padding: '10px',
      width: '300px',
      textAlign: 'center'
    }}>
      <div style={{
        border: '2px solid white',
        height: '30px',
        backgroundColor: '#00003a',
        position: 'relative'
      }}>
        <div style={{
          height: '100%',
          width: `${percent}%`,
          backgroundColor: '#3399FF'
        }} />
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '5px',
        fontWeight: 'bold'
      }}>
        <span>Lv {current_level}</span>
        <span>Lv {next_level}</span>
      </div>

      <div style={{ marginTop: '5px' }}>
        {xp}/{maxXp} px
      </div>
    </div>
  );
};

export default XPBar;