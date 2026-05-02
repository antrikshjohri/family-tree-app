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
    const member = await prisma.familyMember.findUnique({
      where: { id },
      include: { tree: true }
    });

    if (!member || member.tree.userId !== session.user.id) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    return NextResponse.json(member);
  } catch (error) {
    return NextResponse.json({ message: "Error fetching member" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await req.json();
    
    // Check permission
    const existing = await prisma.familyMember.findUnique({
      where: { id },
      include: { tree: true }
    });

    if (!existing || existing.tree.userId !== session.user.id) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    const updated = await prisma.familyMember.update({
      where: { id },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        gender: data.gender,
        dob: data.dob ? new Date(data.dob) : null,
        dod: data.dod ? new Date(data.dod) : null,
        causeOfDeath: data.causeOfDeath,
        birthplace: data.birthplace,
        occupation: data.occupation,
        bio: data.bio,
        socialLinks: data.socialLinks ? JSON.stringify(data.socialLinks) : null,
      }
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error updating member" }, { status: 500 });
  }
}
