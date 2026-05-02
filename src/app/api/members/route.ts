import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await req.json();
    const { treeId, firstName, lastName, gender, parentId } = data;

    // Verify tree belongs to user
    const tree = await prisma.familyTree.findUnique({
      where: { id: treeId, userId: session.user.id }
    });

    if (!tree) {
      return NextResponse.json({ message: "Tree not found" }, { status: 404 });
    }

    const member = await prisma.familyMember.create({
      data: {
        treeId,
        firstName,
        lastName,
        gender
      }
    });

    // If parentId is provided, create relationship
    if (parentId) {
      await prisma.relationship.create({
        data: {
          treeId,
          fromId: parentId,
          toId: member.id,
          type: "PARENT"
        }
      });
    }

    return NextResponse.json(member, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error creating member" }, { status: 500 });
  }
}
