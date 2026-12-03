import React from 'react';
import withLogger from '../hoc/withLogger';

class LegacyBadge extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      waves: 0,
    };
  }

  handleWave = () => {
    this.setState((prevState) => ({
      waves: prevState.waves + 1,
    }));
  };

  render() {
    const { role = 'BSIT Student (2nd Year)', school = 'Asia Pacific College' } = this.props;
    const { waves } = this.state;

    return (
      <div
        style={{
          border: '1px solid #22c55e',
          backgroundColor: '#111827',
          padding: '16px 20px',
          borderRadius: '12px',
          margin: '16px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ textAlign: 'left' }}>
          <strong style={{ color: '#22c55e', fontSize: '1.05rem' }}>{role}</strong>
          <p style={{ margin: '4px 0 0', opacity: 0.85 }}>{school}</p>
        </div>
        <button
          type="button"
          onClick={this.handleWave}
          style={{
            backgroundColor: '#22c55e',
            color: '#0a0a0a',
            border: 'none',
            padding: '8px 14px',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          👋 Wave ({waves})
        </button>
      </div>
    );
  }
}

export default withLogger(LegacyBadge);
