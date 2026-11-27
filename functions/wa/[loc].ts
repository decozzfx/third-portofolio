import {
  buildWaUrl,
  parseLocation,
  refererPath,
} from "../../src/lib/wa-redirect.ts";

// Minimal local types: avoids a @cloudflare/workers-types dependency.
interface AnalyticsEngineDataset {
  writeDataPoint(point: {
    indexes?: string[];
    blobs?: string[];
    doubles?: number[];
  }): void;
}
interface Env {
  WA_CLICKS?: AnalyticsEngineDataset;
}
interface Context {
  request: Request;
  params: Record<string, string | string[]>;
  env: Env;
}

export const onRequestGet = ({ request, params, env }: Context): Response => {
  const loc = parseLocation(params.loc);
  const url = new URL(request.url);

  try {
    env.WA_CLICKS?.writeDataPoint({
      indexes: [loc],
      blobs: [loc, refererPath(request.headers.get("referer"))],
      doubles: [1],
    });
  } catch {
    // Tracking must never break the redirect.
  }

  let location: string;
  try {
    location = buildWaUrl(url.searchParams.get("text"));
  } catch {
    location = buildWaUrl(null);
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      "Cache-Control": "no-store",
    },
  });
};
