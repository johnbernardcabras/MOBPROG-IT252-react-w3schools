import React from 'react';
import withLogger from '../hoc/withLogger';
class LegacyBadge extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      status: 'Active Student',
      clicks: 0,
    };
  }

  componentDidMount() {
    console.log('LegacyBadge mounted successfully');
  }

  handleVerify = () => {
    this.setState((prevState) => ({
      status: 'Verified Developer',
      clicks: prevState.clicks + 1,
    }));
  };

  render() {
    const { role = 'BSIT Student', school = 'Asia Pacific College' } = this.props;
    const { status, clicks } = this.state;

    const badgeLabel = `${role} @ ${school} — ${status}`;

    return (
      <div className="legacy-badge" style={{ border: '1px solid #22c55e', padding: '10px', borderRadius: '8px', margin: '10px 0' }}>
        <p>{badgeLabel}</p>
        <button type="button" onClick={this.handleVerify}>
          Verify Status ({clicks})
        </button>
      </div>
    );
  }
}

const EnhancedLegacyBadge = withLogger(LegacyBadge);
export default EnhancedLegacyBadge;
