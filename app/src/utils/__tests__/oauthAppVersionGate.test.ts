import * as tauriApp from '@tauri-apps/api/app';
import * as tauriCore from '@tauri-apps/api/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { evaluateOAuthAppVersionGate } from '../oauthAppVersionGate';

vi.mock('@tauri-apps/api/app', () => ({ getVersion: vi.fn() }));

vi.mock('@tauri-apps/api/core', () => ({ isTauri: vi.fn() }));

const mockConfig = vi.hoisted(() => ({ MINIMUM_SUPPORTED_APP_VERSION: '' }));

vi.mock('../config', () => ({
  get MINIMUM_SUPPORTED_APP_VERSION() {
    return mockConfig.MINIMUM_SUPPORTED_APP_VERSION;
  },
  LATEST_APP_DOWNLOAD_URL: 'https://example.com/download',
}));

describe('evaluateOAuthAppVersionGate', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mockConfig.MINIMUM_SUPPORTED_APP_VERSION = '';
  });

  it('allows if no minimum version is configured', async () => {
    mockConfig.MINIMUM_SUPPORTED_APP_VERSION = '';
    const result = await evaluateOAuthAppVersionGate();
    expect(result).toEqual({ ok: true });
  });

  it('allows if minimum version is invalid', async () => {
    mockConfig.MINIMUM_SUPPORTED_APP_VERSION = 'invalid';
    const result = await evaluateOAuthAppVersionGate();
    expect(result).toEqual({ ok: true });
  });

  it('allows if not in Tauri', async () => {
    mockConfig.MINIMUM_SUPPORTED_APP_VERSION = '1.0.0';
    vi.mocked(tauriCore.isTauri).mockReturnValue(false);
    const result = await evaluateOAuthAppVersionGate();
    expect(result).toEqual({ ok: true });
  });

  it('blocks if getVersion fails', async () => {
    mockConfig.MINIMUM_SUPPORTED_APP_VERSION = '1.0.0';
    vi.mocked(tauriCore.isTauri).mockReturnValue(true);
    vi.mocked(tauriApp.getVersion).mockRejectedValue(new Error('fail'));
    const result = await evaluateOAuthAppVersionGate();
    expect(result).toEqual({
      ok: false,
      current: 'unknown',
      minimum: '1.0.0',
      downloadUrl: 'https://example.com/download',
    });
  });

  it('blocks if current version is unparseable', async () => {
    mockConfig.MINIMUM_SUPPORTED_APP_VERSION = '1.0.0';
    vi.mocked(tauriCore.isTauri).mockReturnValue(true);
    vi.mocked(tauriApp.getVersion).mockResolvedValue('invalid');
    const result = await evaluateOAuthAppVersionGate();
    expect(result).toEqual({
      ok: false,
      current: 'invalid',
      minimum: '1.0.0',
      downloadUrl: 'https://example.com/download',
    });
  });

  it('allows if current >= minimum', async () => {
    mockConfig.MINIMUM_SUPPORTED_APP_VERSION = '1.0.0';
    vi.mocked(tauriCore.isTauri).mockReturnValue(true);
    vi.mocked(tauriApp.getVersion).mockResolvedValue('1.0.0');
    let result = await evaluateOAuthAppVersionGate();
    expect(result).toEqual({ ok: true });

    vi.mocked(tauriApp.getVersion).mockResolvedValue('1.1.0');
    result = await evaluateOAuthAppVersionGate();
    expect(result).toEqual({ ok: true });
  });

  it('blocks if current < minimum', async () => {
    mockConfig.MINIMUM_SUPPORTED_APP_VERSION = '1.0.0';
    vi.mocked(tauriCore.isTauri).mockReturnValue(true);
    vi.mocked(tauriApp.getVersion).mockResolvedValue('0.9.9');
    const result = await evaluateOAuthAppVersionGate();
    expect(result).toEqual({
      ok: false,
      current: '0.9.9',
      minimum: '1.0.0',
      downloadUrl: 'https://example.com/download',
    });
  });
});
