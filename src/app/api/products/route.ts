import { NextResponse } from 'next/server';
import { getProducts, addProduct, readDb, writeDb } from '@/lib/db';
import { techGadgets } from '@/lib/seeder';
import { v4 as uuidv4 } from 'uuid';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const seed = searchParams.get('seed');

        let products = getProducts();

        // Seed logic: If DB is empty or seed param is present
        if (products.length === 0 || seed === 'true') {
            const db = readDb();
            db.products = techGadgets;
            writeDb(db);
            products = techGadgets;
        }

        if (category) {
            products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }

        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Basic validation
        if (!body.name || !body.price || !body.category) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const newProduct = {
            ...body,
            id: body.id || uuidv4(),
        };

        const created = addProduct(newProduct);
        return NextResponse.json(created, { status: 201 });

    } catch (error) {
        return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
    }
}
