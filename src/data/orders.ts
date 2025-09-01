import { Order } from '../types';

export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    userId: '2',
    items: [
      {
        product: {
          id: '1',
          name: 'Organic Tomatoes',
          category: 'vegetables',
          price: 120,
          unit: 'kg',
          description: 'Fresh, juicy organic tomatoes grown without pesticides',
          image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg',
          inStock: true,
          organicCertified: true
        },
        quantity: 2
      },
      {
        product: {
          id: '5',
          name: 'Organic Moong Dal',
          category: 'pulses',
          price: 180,
          unit: 'kg',
          description: 'High-protein organic moong dal, perfect for healthy meals',
          image: 'https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg',
          inStock: true,
          organicCertified: true
        },
        quantity: 1
      }
    ],
    total: 420,
    status: 'delivered',
    createdAt: '2024-12-01',
    shippingAddress: '123 Green Street, Organic City, 12345'
  },
  {
    id: 'ORD002',
    userId: '2',
    items: [
      {
        product: {
          id: '8',
          name: 'Organic Basmati Rice',
          category: 'rice',
          price: 300,
          unit: 'kg',
          description: 'Aromatic organic basmati rice, aged to perfection',
          image: 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg',
          inStock: true,
          organicCertified: true
        },
        quantity: 1
      }
    ],
    total: 300,
    status: 'shipped',
    createdAt: '2024-12-15',
    shippingAddress: '123 Green Street, Organic City, 12345'
  },
  {
    id: 'ORD003',
    userId: '2',
    items: [
      {
        product: {
          id: '2',
          name: 'Organic Spinach',
          category: 'vegetables',
          price: 80,
          unit: 'bunch',
          description: 'Fresh green organic spinach leaves, rich in iron',
          image: 'https://images.pexels.com/photos/2325043/pexels-photo-2325043.jpeg',
          inStock: true,
          organicCertified: true
        },
        quantity: 3
      }
    ],
    total: 240,
    status: 'pending',
    createdAt: '2024-12-20',
    shippingAddress: '123 Green Street, Organic City, 12345'
  }
];