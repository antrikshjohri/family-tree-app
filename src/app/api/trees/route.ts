import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const trees = await prisma.familyTree.findMany({
      where: { userId: session.user.id },
      orderBy: { updatedAt: "desc" },
    });
    return NextResponse.json(trees);
  } catch (error) {
    return NextResponse.json({ message: "Error fetching trees" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { name, description } = await req.json();
    if (!name) {
      return NextResponse.json({ message: "Name is required" }, { status: 400 });
    }

    const tree = await prisma.familyTree.create({
      data: {
        name,
        description,
        userId: session.user.id,
      },
    });

    return NextResponse.json(tree, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Error creating tree" }, { status: 500 });
  }
}
