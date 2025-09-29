// Sample data for stores and products
const storesData = [
    {
        id: 'Brickstar',
        name: 'Brickstar.in',
        description: 'LEGOs, LEGO style blocks, inlocking blocks.',
        category: 'Toy Shop',
        rating: 4.8,
        deliveryTime: '15-30 min',
        image: 'https://firebasestorage.googleapis.com/v0/b/gozoho-fc86f.firebasestorage.app/o/brickbos.png?alt=media&token=e7a20c9b-31ec-43e7-99bf-d1f89c6370b1',
        whatsapp: '919876543210'
    },
    {
        id: 'fashion-hub',
        name: 'Fashion Hub',
        description: 'Trendy clothing & accessories for all',
        category: 'fashion',
        rating: 4.6,
        deliveryTime: '1-2 days',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400&fit=crop',
        whatsapp: '919876543211'
    },
    {
        id: 'cafe-delight',
        name: 'Cafe Delight',
        description: 'Fresh coffee, pastries & light meals',
        category: 'food',
        rating: 4.9,
        deliveryTime: '20-40 min',
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=400&fit=crop',
        whatsapp: '919876543212'
    },
    {
        id: 'tech-world',
        name: 'Tech World',
        description: 'Latest gadgets & electronics',
        category: 'electronics',
        rating: 4.7,
        deliveryTime: 'same day',
        image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=400&fit=crop',
        whatsapp: '919876543213'
    },
    {
        id: 'book-corner',
        name: 'Book Corner',
        description: 'Books, stationery & educational materials',
        category: 'books',
        rating: 4.8,
        deliveryTime: 'next day',
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop',
        whatsapp: '919876543214'
    },
    {
        id: 'health-plus',
        name: 'Health Plus',
        description: 'Medicines, health & wellness products',
        category: 'pharmacy',
        rating: 4.9,
        deliveryTime: 'express',
        image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?w=800&h=400&fit=crop',
        whatsapp: '919876543215'
    }
];

const productsData = {
    'raj-grocery': [
        { id: '1', name: 'Fresh Tomatoes', price: 40, unit: 'kg', category: 'vegetables', emoji: '🍅', stock: 25 },
        { id: '2', name: 'Red Onions', price: 30, unit: 'kg', category: 'vegetables', emoji: '🧅', stock: 15 },
        { id: '3', name: 'Fresh Apples', price: 120, unit: 'kg', category: 'fruits', emoji: '🍎', stock: 20 },
        { id: '4', name: 'Bananas', price: 60, unit: 'dozen', category: 'fruits', emoji: '🍌', stock: 30 },
        { id: '5', name: 'Fresh Milk', price: 55, unit: 'L', category: 'dairy', emoji: '🥛', stock: 40 },
        { id: '6', name: 'Paneer', price: 280, unit: '500g', category: 'dairy', emoji: '🧀', stock: 10 },
        { id: '7', name: 'Potato Chips', price: 20, unit: 'pack', category: 'snacks', emoji: '🍟', stock: 50 },
        { id: '8', name: 'Biscuits', price: 25, unit: 'pack', category: 'snacks', emoji: '🍪', stock: 35 },
        { id: '9', name: 'Coca Cola', price: 40, unit: 'bottle', category: 'beverages', emoji: '🥤', stock: 60 },
        { id: '10', name: 'Fresh Juice', price: 80, unit: 'bottle', category: 'beverages', emoji: '🧃', stock: 25 },
        { id: '11', name: 'Green Peas', price: 45, unit: 'kg', category: 'vegetables', emoji: '🟢', stock: 12 },
        { id: '12', name: 'Oranges', price: 80, unit: 'kg', category: 'fruits', emoji: '🍊', stock: 18 }
    ],
    'fashion-hub': [
        { id: '13', name: 'Cotton T-Shirt', price: 299, unit: 'piece', category: 'clothing', emoji: '👕', stock: 20 },
        { id: '14', name: 'Denim Jeans', price: 899, unit: 'piece', category: 'clothing', emoji: '👖', stock: 15 },
        { id: '15', name: 'Summer Dress', price: 699, unit: 'piece', category: 'clothing', emoji: '👗', stock: 12 },
        { id: '16', name: 'Sports Shoes', price: 1299, unit: 'pair', category: 'footwear', emoji: '👟', stock: 8 },
        { id: '17', name: 'Leather Wallet', price: 499, unit: 'piece', category: 'accessories', emoji: '👛', stock: 25 },
        { id: '18', name: 'Sunglasses', price: 799, unit: 'piece', category: 'accessories', emoji: '🕶️', stock: 18 }
    ],
    'cafe-delight': [
        { id: '19', name: 'Cappuccino', price: 120, unit: 'cup', category: 'beverages', emoji: '☕', stock: 50 },
        { id: '20', name: 'Chocolate Croissant', price: 80, unit: 'piece', category: 'pastries', emoji: '🥐', stock: 30 },
        { id: '21', name: 'Sandwich', price: 150, unit: 'piece', category: 'food', emoji: '🥪', stock: 40 },
        { id: '22', name: 'Fresh Juice', price: 100, unit: 'glass', category: 'beverages', emoji: '🧃', stock: 35 },
        { id: '23', name: 'Muffin', price: 70, unit: 'piece', category: 'pastries', emoji: '🧁', stock: 25 },
        { id: '24', name: 'Salad Bowl', price: 180, unit: 'bowl', category: 'food', emoji: '🥗', stock: 20 }
    ],
    'tech-world': [
        { id: '25', name: 'Smartphone', price: 15999, unit: 'piece', category: 'mobile', emoji: '📱', stock: 10 },
        { id: '26', name: 'Wireless Earbuds', price: 2999, unit: 'pair', category: 'audio', emoji: '🎧', stock: 15 },
        { id: '27', name: 'Power Bank', price: 899, unit: 'piece', category: 'accessories', emoji: '🔋', stock: 25 },
        { id: '28', name: 'USB Cable', price: 199, unit: 'piece', category: 'accessories', emoji: '🔌', stock: 50 },
        { id: '29', name: 'Laptop Stand', price: 599, unit: 'piece', category: 'accessories', emoji: '💻', stock: 20 },
        { id: '30', name: 'Bluetooth Speaker', price: 1299, unit: 'piece', category: 'audio', emoji: '🔊', stock: 12 }
    ],
    'book-corner': [
        { id: '31', name: 'Fiction Novel', price: 299, unit: 'book', category: 'books', emoji: '📚', stock: 30 },
        { id: '32', name: 'Notebook Set', price: 150, unit: 'set', category: 'stationery', emoji: '📒', stock: 40 },
        { id: '33', name: 'Pen Set', price: 99, unit: 'set', category: 'stationery', emoji: '✏️', stock: 60 },
        { id: '34', name: 'Study Guide', price: 399, unit: 'book', category: 'education', emoji: '📖', stock: 25 },
        { id: '35', name: 'Art Supplies', price: 499, unit: 'kit', category: 'art', emoji: '🎨', stock: 15 },
        { id: '36', name: 'Calculator', price: 299, unit: 'piece', category: 'electronics', emoji: '🔢', stock: 20 }
    ],
    'health-plus': [
        { id: '37', name: 'Vitamin C Tablets', price: 199, unit: 'bottle', category: 'supplements', emoji: '💊', stock: 35 },
        { id: '38', name: 'Hand Sanitizer', price: 49, unit: 'bottle', category: 'hygiene', emoji: '🧴', stock: 80 },
        { id: '39', name: 'Face Masks', price: 99, unit: 'pack', category: 'safety', emoji: '😷', stock: 50 },
        { id: '40', name: 'First Aid Kit', price: 299, unit: 'kit', category: 'medical', emoji: '🩹', stock: 20 },
        { id: '41', name: 'Thermometer', price: 199, unit: 'piece', category: 'medical', emoji: '🌡️', stock: 25 },
        { id: '42', name: 'Pain Relief Gel', price: 89, unit: 'tube', category: 'medicine', emoji: '🧴', stock: 40 }
    ]
};