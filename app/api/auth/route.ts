// Stub auth route. Real implementation comes from Milestone 2.
import { NextResponse } from 'next/server';

export async function POST() {
    return NextResponse.json({ ok: false, error: 'not_implemented' }, { status: 501 });
}
