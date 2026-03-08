import fs from 'fs';
import path from 'path';

// Using a local JSON file as our database
const dbFilePath = path.join(process.cwd(), 'data.json');

// Interface for our DB schema
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    category: string;
    image: string;
    images?: string[];
    features?: string[];
    stock: number;
}

export interface Settings {
    storeName: string;
    currency: string;
    adminPassword: string;
    taxRate: number;
}

export interface Review {
    id: string;
    productId: string;
    customerName: string;
    rating: number;
    comment: string;
    date: string;
}

export interface DbSchema {
    products: Product[];
    orders: any[];
    settings: Settings;
    reviews: Review[];
}

const defaultData: DbSchema = {
    products: [],
    orders: [],
    settings: {
        storeName: "Auresphera Store",
        currency: "USD",
        adminPassword: "admin123",
        taxRate: 0
    },
    reviews: []
};

// Initialize DB if it doesn't exist
export function initDb() {
    if (!fs.existsSync(dbFilePath)) {
        fs.writeFileSync(dbFilePath, JSON.stringify(defaultData, null, 2), 'utf-8');
    }
}

// Read database
export function readDb(): DbSchema {
    initDb();
    try {
        const data = fs.readFileSync(dbFilePath, 'utf-8');
        const db = JSON.parse(data);
        return {
            products: db.products || [],
            orders: db.orders || [],
            settings: db.settings || defaultData.settings,
            reviews: db.reviews || []
        };
    } catch (e) {
        return defaultData;
    }
}

// Write to database
export function writeDb(data: DbSchema) {
    fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Helper functions for products
export function getProducts() {
    return readDb().products;
}

export function getProductById(id: string) {
    return readDb().products.find(p => p.id === id);
}

export function addProduct(product: Product) {
    const db = readDb();
    db.products.push(product);
    writeDb(db);
    return product;
}

export function updateProduct(id: string, updates: Partial<Product>) {
    const db = readDb();
    const index = db.products.findIndex(p => p.id === id);
    if (index !== -1) {
        db.products[index] = { ...db.products[index], ...updates };
        writeDb(db);
        return db.products[index];
    }
    return null;
}

export function deleteProduct(id: string) {
    const db = readDb();
    const initialLength = db.products.length;
    db.products = db.products.filter(p => p.id !== id);
    if (db.products.length !== initialLength) {
        writeDb(db);
        return true;
    }
    return false;
}

// Helper functions for settings
export function getSettings() {
    return readDb().settings;
}

export function updateSettings(updates: Partial<Settings>) {
    const db = readDb();
    db.settings = { ...db.settings, ...updates };
    writeDb(db);
    return db.settings;
}

// Helper functions for reviews
export function getReviews() {
    return readDb().reviews;
}

export function addReview(review: Review) {
    const db = readDb();
    db.reviews.push(review);
    writeDb(db);
    return review;
}

export function deleteReview(id: string) {
    const db = readDb();
    const initialLength = db.reviews.length;
    db.reviews = db.reviews.filter(r => r.id !== id);
    if (db.reviews.length !== initialLength) {
        writeDb(db);
        return true;
    }
    return false;
}
