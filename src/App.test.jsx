import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App, { APP_VERSION } from './App.jsx';

describe('Cloud CI/CD React Frontend', () => {
  it('renders project heading and student credentials', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('Cloud DevOps CI/CD Dashboard');
    expect(html).toContain('Muhammad Fahaz Khan');
    expect(html).toContain('24SP-047-CS');
  });

  it('displays the release version tag', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain(`Release ${APP_VERSION}`);
  });

  it('shows active pipeline status badge', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('Pipeline Active');
  });
});
