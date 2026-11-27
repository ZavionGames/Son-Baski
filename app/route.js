import newspaper from '../render.cjs';
export const dynamic = 'force-dynamic';
export function GET() {
  return new Response(newspaper(process.cwd()), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}


