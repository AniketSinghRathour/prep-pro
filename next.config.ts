import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Study & Spaced Repetition rewrites
      { source: '/api/concepts', destination: '/api/study/concepts' },
      { source: '/api/concept', destination: '/api/study/card' },
      { source: '/api/sessions', destination: '/api/study/sessions' },
      { source: '/api/analytics', destination: '/api/study/analytics' },
      { source: '/api/planner', destination: '/api/study/planner' },
      { source: '/api/practice', destination: '/api/study/practice' },

      // AI Tutor & Knowledge Vector rewrites
      { source: '/api/chat', destination: '/api/tutor/chat' },
      { source: '/api/memories', destination: '/api/tutor/memories' },
      { source: '/api/vector', destination: '/api/tutor/vector' },

      // Multimodal Media rewrites
      { source: '/api/video', destination: '/api/media/video' },
      { source: '/api/image', destination: '/api/media/image' },
      { source: '/api/dub/:path*', destination: '/api/media/dub/:path*' },

      // System Telemetry rewrites
      { source: '/api/db/status', destination: '/api/system/db-status' },
    ];
  },
};

export default nextConfig;
