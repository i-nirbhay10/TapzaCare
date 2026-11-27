/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { mockServer } from '../src/api/mock/mockServer';

test(
  'renders correctly',
  async () => {
    mockServer.resetStateForTests();
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });
    expect(renderer.toJSON()).not.toBeNull();
    await ReactTestRenderer.act(async () => {
      renderer.unmount();
    });
  },
  15000,
);
