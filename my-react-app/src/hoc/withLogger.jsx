import { useEffect } from 'react';

export default function withLogger(WrappedComponent) {
  return function ComponentWithLogger(props) {
    useEffect(() => {
      console.log(`${WrappedComponent.name || 'Component'} mounted`);
    }, []);

    return <WrappedComponent {...props} />;
  };
}
