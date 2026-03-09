// Sample Data Initialization for Medicart
function initializeSampleData() {
    // Check if data already exists
    if (localStorage.getItem('sampleDataLoaded')) {
        return;
    }

    // Sample Users
    const sampleUsers = [
        {
            id: 1001,
            name: "Rajesh Kumar",
            email: "rajesh@example.com",
            phone: "9876543210",
            password: "password123",
            role: "user"
        },
        {
            id: 1002,
            name: "Priya Sharma",
            email: "priya@example.com",
            phone: "9876543211",
            password: "password123",
            role: "user"
        },
        {
            id: 1003,
            name: "Amit Patel",
            email: "amit@example.com",
            phone: "9876543212",
            password: "password123",
            role: "user"
        }
    ];

    // Sample Orders
    const sampleOrders = [
        {
            orderId: "ORD1001",
            items: [
                { id: 1, name: "Dolo 650mg Paracetamol Tablet", price: 25, quantity: 2, image: "assets/images/OIP.webp", category: "medicine" },
                { id: 5, name: "Benadryl Cough Syrup 150ml", price: 85, quantity: 1, image: "assets/images/benadryl.jpg", category: "medicine" }
            ],
            total: 175,
            paymentMethod: "UPI (GPAY)",
            address: {
                name: "Rajesh Kumar",
                phone: "9876543210",
                pincode: "560001",
                house: "123, MG Road",
                street: "Brigade Road",
                landmark: "Near Metro Station",
                city: "Bangalore",
                state: "Karnataka",
                isDefault: true
            },
            orderDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            orderTimestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
            etaMinutes: 30,
            zone: "Central",
            traffic: "Low",
            risk: "Low",
            status: "Delivered"
        },
        {
            orderId: "ORD1002",
            items: [
                { id: 15, name: "Nivea Soft Moisturizing Cream 100ml", price: 299, quantity: 1, image: "assets/images/nivea-soft-cream.jpg", category: "skincare" },
                { id: 16, name: "Vaseline Lip Therapy SPF 15 10g", price: 129, quantity: 2, image: "assets/images/vaseline-lip-therapy.jpg", category: "skincare" }
            ],
            total: 597,
            paymentMethod: "Cash on Delivery",
            address: {
                name: "Priya Sharma",
                phone: "9876543211",
                pincode: "560037",
                house: "45, Whitefield Main Road",
                street: "ITPL Road",
                landmark: "Near Forum Mall",
                city: "Bangalore",
                state: "Karnataka",
                isDefault: true
            },
            orderDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            orderTimestamp: Date.now() - 1 * 24 * 60 * 60 * 1000,
            etaMinutes: 45,
            zone: "East",
            traffic: "Medium",
            risk: "Medium",
            status: "Out for Delivery"
        },
        {
            orderId: "ORD1003",
            items: [
                { id: 2, name: "HealthKart Vitamin D3 Tablets", price: 150, quantity: 1, image: "assets/images/hk-vitals.jpg", category: "vitamins" },
                { id: 6, name: "Revital H Multivitamin Tablets 60 Caps", price: 200, quantity: 1, image: "assets/images/revital.jpg", category: "vitamins" },
                { id: 10, name: "Omron Blood Pressure Monitor HEM-7120", price: 1299, quantity: 1, image: "assets/images/omron.jpg", category: "24-7-health" }
            ],
            total: 1689,
            paymentMethod: "Card (****4532)",
            address: {
                name: "Amit Patel",
                phone: "9876543212",
                pincode: "560068",
                house: "78, BTM Layout",
                street: "2nd Stage",
                landmark: "Near Udupi Garden",
                city: "Bangalore",
                state: "Karnataka",
                isDefault: true
            },
            orderDate: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
            orderTimestamp: Date.now() - 5 * 60 * 60 * 1000,
            etaMinutes: 35,
            zone: "South",
            traffic: "Low",
            risk: "Low",
            status: "Processing"
        }
    ];

    // Sample Addresses
    const sampleAddresses = [
        {
            name: "Rajesh Kumar",
            phone: "9876543210",
            pincode: "560001",
            house: "123, MG Road",
            street: "Brigade Road",
            landmark: "Near Metro Station",
            city: "Bangalore",
            state: "Karnataka",
            isDefault: true
        },
        {
            name: "Rajesh Kumar",
            phone: "9876543210",
            pincode: "560034",
            house: "456, Indiranagar",
            street: "100 Feet Road",
            landmark: "Near Chinmaya Mission Hospital",
            city: "Bangalore",
            state: "Karnataka",
            isDefault: false
        }
    ];

    // Save to localStorage
    localStorage.setItem('medicartUsers', JSON.stringify(sampleUsers));
    localStorage.setItem('userOrders', JSON.stringify(sampleOrders));
    localStorage.setItem('medicartAddresses', JSON.stringify(sampleAddresses));
    localStorage.setItem('sampleDataLoaded', 'true');

    console.log('✅ Sample data loaded successfully!');
    console.log('📧 Test Login Credentials:');
    console.log('   Email: rajesh@example.com | Password: password123');
    console.log('   Email: priya@example.com | Password: password123');
    console.log('   Email: amit@example.com | Password: password123');
}

// Auto-initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSampleData);
} else {
    initializeSampleData();
}
