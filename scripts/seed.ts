import PocketBase from 'pocketbase';

const pb = new PocketBase('http://127.0.0.1:8090');

const products = [
  {
    name: "Sake Nigiri",
    description: "Saumon frais de qualité supérieure sur riz vinaigré.",
    price: "8€",
    category: "Nigiri",
    image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?q=80&w=800&auto=format&fit=crop",
    isPopular: true,
    isNew: false
  },
  {
    name: "Maguro Nigiri",
    description: "Thon rouge fondant, sélectionné chaque matin.",
    price: "10€",
    category: "Nigiri",
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=800&auto=format&fit=crop",
    isPopular: false,
    isNew: false
  },
  {
    name: "Dragon Roll",
    description: "Crevette tempura, avocat, anguille grillée et sauce unagi.",
    price: "18€",
    category: "Rolls",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
    isPopular: true,
    isNew: false
  },
  {
    name: "Spicy Tuna Roll",
    description: "Thon épicé, concombre, oignons verts et sésame.",
    price: "14€",
    category: "Rolls",
    image: "https://images.unsplash.com/photo-1559466273-d95e72debaf8?q=80&w=800&auto=format&fit=crop",
    isPopular: false,
    isNew: false
  },
  {
    name: "Sashimi Moriawase",
    description: "Assortiment de 12 pièces de poissons fins.",
    price: "28€",
    category: "Sashimi",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c170db76?q=80&w=800&auto=format&fit=crop",
    isPopular: false,
    isNew: true
  },
  {
    name: "Hamachi Sashimi",
    description: "Sériole japonaise, servie avec ponzu et piment.",
    price: "22€",
    category: "Sashimi",
    image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
    isPopular: false,
    isNew: false
  }
];

async function seed() {
  console.log('Seeding products...');
  
  for (const product of products) {
    try {
      await pb.collection('products').create(product);
      console.log(`Created: ${product.name}`);
    } catch (err) {
      console.error(`Failed to create ${product.name}:`, err.message);
    }
  }
  
  console.log('Seed completed!');
}

seed();
