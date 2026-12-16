import { defineConfig } from 'cf/config';

export default defineConfig(({ mode }) => {
  if (mode !== 'notes' && mode !== 'editor') throw new Error('Specify --mode notes or --mode editor');
  return {
    worker: {
      name: `turtle-${mode}-site`,
      compatibilityDate: '2026-12-01',
      // Existing bindings survive an assets-only update. The CI token has no zone permissions.
      domains: process.env.GITHUB_ACTIONS === 'true' ? [] : [`${mode}.shellcosmos.com`],
      workersDev: false,
      assets: { htmlHandling: 'force-trailing-slash', notFoundHandling: '404-page' } as const,
    },
  };
});
