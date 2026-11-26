import { NextResponse } from "next/server";
import { list } from "@/lib/applications";

export const GET = async () => {
  try {
    const applications = await list();
    return NextResponse.json(applications);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to load applications" },
      { status: 500 },
    );
  }
};
