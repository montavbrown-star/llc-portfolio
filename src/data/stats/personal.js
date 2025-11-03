import React, { useState, useEffect } from 'react';

const Age = () => {
  const [age, setAge] = useState();

  useEffect(() => {
    setAge(new Date().getFullYear() - 1993);
  }, []);
  return <>{age}</>;
};

const data = [
  {
    key: 'age',
    label: 'Current age',
    value: <Age />,
  },
  {
    key: 'countries',
    label: 'Countries visited',
    value: 53,
    link: 'https://www.google.com/maps/d/embed?mid=1iBBTscqateQ93pWFVfHCUZXoDu8&z=2',
  },
  {
    key: 'location',
    label: 'Current city',
    value: 'Brownsville, TX',
  },
];

export default data;
