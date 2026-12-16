import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  deleteSignatureById,
  updateSignatureStatus,
  type SignatureStatus,
} from "@/lib/db";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number.parseInt(id, 10);
  if (Number.isNaN(numId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const status =
    record.status === "approved" ||
    record.status === "pending" ||
    record.status === "rejected"
      ? (record.status as SignatureStatus)
      : undefined;
  const featuredOrder =
    typeof record.featuredOrder === "number" ? record.featuredOrder : undefined;
  const showPublicly =
    typeof record.showPublicly === "boolean" ? record.showPublicly : undefined;
  const showMessage =
    typeof record.showMessage === "boolean" ? record.showMessage : undefined;
  const showRoleBadge =
    typeof record.showRoleBadge === "boolean"
      ? record.showRoleBadge
      : undefined;

  const ok = await updateSignatureStatus(numId, {
    status,
    featuredOrder,
    showPublicly,
    showMessage,
    showRoleBadge,
  });
  if (!ok) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number.parseInt(id, 10);
  if (Number.isNaN(numId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const ok = await deleteSignatureById(numId);
  if (!ok) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
