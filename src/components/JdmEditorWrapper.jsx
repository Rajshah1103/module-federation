import * as React from 'react';
import { JdmConfigProvider, DecisionGraph } from "@gorules/jdm-editor";
import "@gorules/jdm-editor/dist/style.css";


console.log('Remote React', React);

const JdmEditorWrapper = ({ value, onChange }) => {
  return (
    <div style={{ width: "100%", height: "600px" }}>
      <JdmConfigProvider>
        <DecisionGraph value={value} onChange={onChange} />
      </JdmConfigProvider>
    </div>
  );
};

JdmEditorWrapper.displayName = 'JdmEditorWrapper';

export default JdmEditorWrapper;
