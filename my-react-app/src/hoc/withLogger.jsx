import { useEffect } from 'react';

export default function withLogger(WrappedComponent) {
  return function ComponentWithLogger(props) {
    useEffect(() => {
      console.log(`[HOC Logger] ${WrappedComponent.name || 'Component'} rendered`);
    }, []);

    return <WrappedComponent {...props} />;
  };
}
