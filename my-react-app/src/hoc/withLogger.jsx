import React, { useEffect } from 'react';

const withLogger = (WrappedComponent, sectionName) => {
  return (props) => {
    useEffect(() => {
      console.log(`[APC Portfolio] Viewed module: ${sectionName}`);
    }, []);

    return <WrappedComponent {...props} />;
  };
};

export default withLogger;