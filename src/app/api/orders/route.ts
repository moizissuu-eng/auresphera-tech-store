import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
    try {
        const db = readDb();
        return NextResponse.json(db.orders);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (!body.items || body.items.length === 0) {
            return NextResponse.json({ error: 'No items in order' }, { status: 400 });
        }

        const db = readDb();
        const newOrder = {
            id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
            customer: body.customer || 'Guest',
            items: body.items,
            amount: body.amount,
            status: 'Processing',
            date: new Date().toISOString(),
        };

        db.orders.unshift(newOrder); // Add to beginning
        writeDb(db);

        return NextResponse.json(newOrder, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
    }
}
