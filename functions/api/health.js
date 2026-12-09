export async function onRequestGet({ env }) {
  if (!env.DB) {
    return Response.json({
      ok: false,
      error: "D1 binding DB not found"
    }, { status: 503 });
  }

  try {
    const result = await env.DB
      .prepare("SELECT 1 AS connected")
      .first();

    return Response.json({
      ok: result?.connected === 1,
      database: "connected",
      service: "AQW Vietnam Guide",
      rights_holder: "WStratos & Guild AQWVietnam Collector",
      copyright: "© 2026 WStratos (Website, source code, Vietnamese storyline) · © 2020 Guild AQWVietnam Collector (Vietnamese guide info) · © Artix Entertainment LLC (Original game assets & info).",
      copyright_vi: "Bản quyền Website, source code và cốt truyện tiếng Việt thuộc về WStratos. Bản quyền thông tin tiếng Việt thuộc về Guild AQWVietnam Collector (2020). Bản quyền hình ảnh và thông tin nguyên bản thuộc về Artix Entertainment."
    });
  } catch (error) {
    console.error("D1 health check failed", error);

    return Response.json({
      ok: false,
      error: "Database connection failed"
    }, { status: 503 });
  }
}
