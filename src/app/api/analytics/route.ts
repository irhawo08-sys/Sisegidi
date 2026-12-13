
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const token = process.env.VERCEL_API_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;
  const teamSlug = process.env.VERCEL_TEAM_SLUG;

  if (!token || !projectId || !teamSlug) {
    return NextResponse.json(
      { error: "Analytics configuration is incomplete" },
      { status: 500 }
    );
  }

  const until = new Date();
  const since = new Date();
  since.setDate(since.getDate() - 30);

  const formatDate = (date: Date) =>
    date.toISOString().slice(0, 10);

  const url = new URL(
    "https://api.vercel.com/v1/query/web-analytics/visits/aggregate"
  );

  url.searchParams.set("projectId", projectId);
  url.searchParams.set("slug", teamSlug);
  url.searchParams.set("since", formatDate(since));
  url.searchParams.set("until", formatDate(until));
  url.searchParams.set("by", "day");

  try {
    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Unable to retrieve analytics" },
        { status: 502 }
      );
    }

    const result = await response.json();
    const rows = Array.isArray(result.data) ? result.data : [];

    const totals = rows.reduce(
      (sum: { visitors: number; pageViews: number }, row: any) => ({
        visitors: sum.visitors + (row.visitors ?? 0),
        pageViews: sum.pageViews + (row.pageviews ?? 0),
      }),
      { visitors: 0, pageViews: 0 }
    );

    return NextResponse.json({
      ...totals,
      period: "last 30 days",
    });
  } catch {
    return NextResponse.json(
      { error: "Analytics service unavailable" },
      { status: 500 }
    );
  }
}
