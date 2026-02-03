import React from 'react';
import { Canvas } from '@react-three/fiber';
import StarField from './components/StarField';
import Overlay from './components/Overlay';
import './App.css';

const App: React.FC = () => {
    return (
        <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#000' }}>
            <svg className="dotted-grid" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="dottedGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" fill="white" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dottedGrid)" />
            </svg>

            <div id="canvas-container">
                <Canvas camera={{ position: [0, 0, 1], fov: 60 }}>
                    <StarField />
                </Canvas>
            </div>

            <Overlay />
        </div>
    );
};

export default App;