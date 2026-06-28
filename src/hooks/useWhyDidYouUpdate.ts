import { useEffect, useRef } from 'react';

function useWhyDidYouUpdate(name, props) {
  const previousProps = useRef(props);

  useEffect(() => {
    const changedProps = {};

    Object.keys(props).forEach((key) => {
      if (previousProps.current[key] !== props[key]) {
        changedProps[key] = {
          before: previousProps.current[key],
          after: props[key],
        };
      }
    });

    if (Object.keys(changedProps).length) {
      console.log(name, changedProps);
    }

    previousProps.current = props;
  });
}

export default useWhyDidYouUpdate;
