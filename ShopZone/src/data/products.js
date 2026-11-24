export const categories = [

  { id: "electronics", name: "Electronics", icon: "💻", description: "Gadgets for everyday life" },
  { id: "fashion", name: "Fashion", icon: "👕", description: "Everyday style essentials" },
  { id: "bags", name: "Bags", icon: "🎒", description: "Carry what matters" },
  { id: "accessories", name: "Accessories", icon: "⌚", description: "The finishing touches" }
];

export const products = [
  {
     id: 1, name: "Wireless Headphones", category: "Electronics", 
     price: 5499, oldPrice: 6999, discount: 21, rating: 4.8, reviews: 124, stock: 18, badge: "Best seller",
      image: "https://images.unsplash.com/photo-1509992917-3e8d2f8c4b0a?auto=format&fit=crop&w=900&q=80", 
      description: "Comfortable over-ear wireless headphones with rich sound, soft ear cushions and a long-lasting battery."
     },

  { 
    id: 2, name: "Smart Watch Series", category: "Electronics",
     price: 7999, oldPrice: 9999, discount: 20, rating: 4.6, reviews: 89, stock: 12, badge: "Popular",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
       description: "A sleek everyday smartwatch for notifications, activity tracking and quick access to useful tools."
       },

  { 
    id: 3, name: "Classic Sneakers", category: "Fashion",
     price: 4299, oldPrice: 5299, discount: 19, rating: 4.7, reviews: 156, stock: 24, badge: "Sale",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
       description: "Versatile casual sneakers designed for daily comfort and easy styling." 
      },

  {
     id: 4, name: "Everyday Backpack", category: "Bags",
      price: 3199, oldPrice: 3999, discount: 20, rating: 4.5, reviews: 73, stock: 9, badge: "Limited stock",
       image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
        description: "A practical backpack with roomy storage for study, work and everyday travel." 
      },

  {
     id: 5, name: "Minimal Wrist Watch", category: "Accessories", 
     price: 2899, oldPrice: 3599, discount: 19, rating: 4.4, reviews: 61, stock: 15, badge: "Sale",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
       description: "A minimal wristwatch that pairs easily with casual and formal outfits."
       },

  { 
    id: 6, name: "Travel Shoulder Bag", category: "Bags",
     price: 2399, oldPrice: 2999, discount: 20, rating: 4.6, reviews: 48, stock: 21, badge: "",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
       description: "A lightweight shoulder bag for keeping your daily essentials organized."
       },

  {
     id: 7, name: "Cotton Casual T-Shirt", category: "Fashion",
      price: 1499, oldPrice: 1899, discount: 21, rating: 4.3, reviews: 102, stock: 30, badge: "Value pick",
       image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
        description: "A soft cotton T-shirt with a relaxed fit for everyday wear." 
      },

  { 
    id: 8, name: "Bluetooth Speaker", category: "Electronics",
     price: 3699, oldPrice: 4499, discount: 18, rating: 4.7, reviews: 94, stock: 7, badge: "Popular",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",
       description: "A compact portable speaker with clear audio for your desk or outdoor plans." 
      },

  {
     id: 9, name: "Classic Sunglasses", category: "Accessories",
      price: 1799, oldPrice: 2299, discount: 22, rating: 4.2, reviews: 37, stock: 14, badge: "Sale",
       image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
        description: "Classic sunglasses with a versatile frame for sunny days."
       },

  {
     id: 10, name: "Laptop Sleeve", category: "Accessories",
      price: 1999, oldPrice: 2499, discount: 20, rating: 4.5, reviews: 56, stock: 11, badge: "",
       image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80", 
       description: "A protective padded sleeve for carrying your laptop with confidence." 
      },

  {
     id: 11, name: "Running Shoes", category: "Fashion", 
     price: 5999, oldPrice: 7499, discount: 20, rating: 4.8, reviews: 117, stock: 16, badge: "Top rated", 
     image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80", 
     description: "Lightweight running shoes designed for comfort during walks and workouts." 
    },

  { 
    id: 12, name: "Compact Camera", category: "Electronics", 
    price: 18999, oldPrice: 21999, discount: 14, rating: 4.6, reviews: 29, stock: 5, badge: "New",
     image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80", 
     description: "A compact camera for capturing trips, family moments and creative projects." 
    }
];

export const formatPrice = (amount) =>
  new Intl.NumberFormat("en-PK", { style: "currency", 
    currency: "PKR",
     maximumFractionDigits: 0 
    }).format(amount);