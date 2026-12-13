'use client';

import React, { useEffect, useState } from 'react';
import { Button } from 'antd';
import { fabric } from 'fabric';
import BraftEditor from 'braft-editor';
import mpld3 from 'mpld3';
import { persistReducer } from 'redux-persist';
import Canvas from '../../src/components/editor/canvas/Canvas';
import CanvasSegmentation from '../../src/components/editor/canvas/CanvasSegmentation';
import CanvasCentromere from '../../src/components/editor/canvas/CanvasCentromere';
import '../../src/assets/styles/index.less';
import '../../src/assets/styles/core/canvas.less';

export default function SpikeClient() {
  const [workArea, setWorkArea] = useState<string>('pending');

  useEffect(() => {
    let storage: {
      getItem: (key: string) => Promise<string | null>;
      setItem: (key: string, value: string) => Promise<string>;
      removeItem: (key: string) => Promise<void>;
    };
    try {
      storage = require('redux-persist/lib/storage').default;
    } catch (error) {
      storage = {
        getItem: async () => null,
        setItem: async (_key: string, value: string) => value,
        removeItem: async () => undefined,
      };
    }
    const reducer = persistReducer(
      { key: 'spike', storage, whitelist: ['workArea'] },
      (state = { workArea: { objects: [] } }) => state
    );
    setWorkArea(typeof reducer({ workArea: { objects: [{ type: 'image' }] } }, { type: '@@INIT' }).workArea);
  }, []);

  const report = [
    `fabric ${fabric?.version || 'ok'}`,
    `antd ${typeof Button}`,
    `braft ${typeof BraftEditor}`,
    `mpld3 ${typeof mpld3}`,
    `persist ${typeof persistReducer}`,
    `canvas ${typeof Canvas}`,
    `segmentation ${typeof CanvasSegmentation}`,
    `centromere ${typeof CanvasCentromere}`,
    `workArea ${workArea}`,
  ].join(' | ');

  return (
    <main className="page">
      <h1>Spike</h1>
      <p>{report}</p>
      <Button type="primary">antd</Button>
    </main>
  );
}
