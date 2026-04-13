import React, { useState } from 'react';
import JdmEditor from './components/JdmEditorWrapper';

const App = () => {
  const [graph, setGraph] = useState(null);

  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <JdmEditor
        value={graph}
        onChange={setGraph}
      />
    </div>
  );
};

export default App;