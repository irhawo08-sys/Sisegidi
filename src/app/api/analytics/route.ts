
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

  const url = new URL(
    "https://api.vercel.com/v1/query/web-analytics/visits/count"
  );

  url.searchParams.set("projectId", projectId);
  url.searchParams.set("slug", teamSlug);
  url.searchParams.set("since", since.toISOString());
  url.searchParams.set("until", until.toISOString());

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

    return NextResponse.json(
      {
        visitors: result.data?.visitors ?? 0,
        pageViews: result.data?.pageviews ?? 0,
        period: "last 30 days",
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Analytics service unavailable" },
      { status: 500 }
    );
  }
}

