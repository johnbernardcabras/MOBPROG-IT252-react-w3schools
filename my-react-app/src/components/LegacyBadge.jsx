import React, { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      student: 'John Bernard S. Cabras',
      section: 'BSIT - IT252',
      campus: 'Asia Pacific College, Makati City'
    };
  }

  render() {
    return (
      <div className="apc-banner" title="Official APC Student Profile">
        <p>
          {this.state.student} · {this.state.section} · {this.state.campus}
        </p>
      </div>
    );
  }
}

export default LegacyBadge;