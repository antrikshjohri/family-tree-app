import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const tree = await prisma.familyTree.findUnique({
      where: { id, userId: session.user.id },
      include: {
        members: true,
        relationships: true,
      },
    });

    if (!tree) {
      return NextResponse.json({ message: "Tree not found" }, { status: 404 });
    }

    return NextResponse.json(tree);
  } catch (error) {
    return NextResponse.json({ message: "Error fetching tree" }, { status: 500 });
  }
}
