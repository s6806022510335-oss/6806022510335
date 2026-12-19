import { useState } from 'react';

function Counter() {
  const [counter, setCounter] = useState<number>(0);

  
  

  return (
    <div>
      <h1>Count : {counter}</h1>
      <button onClick={() => setCounter(counter + 1)}>
        ไวรัส
      </button>
    </div>
  );
}

export default Counter;