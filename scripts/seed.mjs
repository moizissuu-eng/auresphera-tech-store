import fs from 'fs';
import path from 'path';

const dbFilePath = path.join(process.cwd(), 'data.json');

async function seedDatabase() {
    console.log('Fetching products from DummyJSON...');
    try {
        const res = await fetch('https://dummyjson.com/products?limit=30');
        const data = await res.json();

        const formattedProducts = data.products.map((p) => ({
            id: p.id.toString(),
            name: p.title,
            description: p.description,
            price: p.price,
            originalPrice: p.price * 1.2,
            category: p.category,
            image: p.thumbnail,
            images: p.images,
            stock: p.stock,
            features: [
                `Brand: ${p.brand || 'Premium'}`,
                `Rating: ${p.rating}/5`,
                `Weight: ${p.weight}g`
            ]
        }));

        const dbData = {
            products: formattedProducts,
            orders: []
        };

        fs.writeFileSync(dbFilePath, JSON.stringify(dbData, null, 2), 'utf-8');
        console.log('Database seeded successfully with', formattedProducts.length, 'products in', dbFilePath);
    } catch (error) {
        console.error('Error seeding database:', error);
    }
}

seedDatabase();
