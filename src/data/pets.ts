export interface Pet {
  id: string;
  name: string;
  type: "perro" | "gato" | "otro";
  breed: string;
  age: string;
  gender: "Masculino" | "Femenino";
  image: string;
  description: string;
  status: "Disponible" | "Adoptado" | "Pendiente";
}

export const pets: Pet[] = [
  {
    id: "1",
    name: "Luna",
    type: "perro",
    breed: "Golden Retriever Mix",
    age: "2 años",
    gender: "Femenino",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
    description:
      "Luna es un alma gentil que ama los paseos largos y que le froten la barriga. Es genial con los niños y otros perros.",
    status: "Disponible",
  },
  {
    id: "2",
    name: "Milo",
    type: "gato",
    breed: "Tabby",
    age: "6 meses",
    gender: "Masculino",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    description:
      "Milo es un gatito juguetón al que le encanta perseguir punteros láser. Es muy cariñoso y ronronea fuerte.",
    status: "Disponible",
  },
  {
    id: "3",
    name: "Rocky",
    type: "perro",
    breed: "Pastor Alemán",
    age: "4 años",
    gender: "Masculino",
    image:
      "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=800&q=80",
    description:
      "Rocky es un protector leal. Necesita un dueño con experiencia que pueda proporcionarle estimulación mental.",
    status: "Pendiente",
  },
  {
    id: "4",
    name: "Bella",
    type: "perro",
    breed: "Beagle",
    age: "3 años",
    gender: "Femenino",
    image:
      "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80",
    description:
      "Bella es una beagle curiosa a la que le encanta olfatear todo. Está muy motivada por la comida y es fácil de entrenar.",
    status: "Adoptado",
  },
  {
    id: "5",
    name: "Simba",
    type: "gato",
    breed: "Maine Coon",
    age: "5 años",
    gender: "Masculino",
    image:
      "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80",
    description:
      "Simba es un gigante gentil. Le encanta descansar en lugares soleados y que lo cepillen.",
    status: "Disponible",
  },
  {
    id: "6",
    name: "Max",
    type: "perro",
    breed: "Labrador Retriever",
    age: "1 año",
    gender: "Masculino",
    image:
      "https://blog.mascotaysalud.com/wp-content/uploads/2019/09/LABRADOR-RETRIEVER-TUMBADO.jpg",
    description:
      "Max está lleno de energía y le encanta jugar a buscar. Sería un gran compañero de senderismo.",
    status: "Disponible",
  },
];
