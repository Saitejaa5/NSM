export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string | null; // null = price to be provided by owner
  image: string;        // filename in public/media/photos/food/
  veg: boolean;
  category: 'VEG' | 'PANEER' | 'CHICKEN';
  preparation: 'Steamed' | 'Fried' | 'Kurkuri';
}

export interface MenuCategory {
  id: 'VEG' | 'PANEER' | 'CHICKEN';
  label: string;
  items: MenuItem[];
}

// Image filenames (stored in public/media/menu/)
// Three unique images reused across all categories by preparation style.
// These are separate from the food gallery (public/media/photos/food/) so
// menu photos never appear in the website gallery.
// If a file is missing, the MenuPreview component shows a placeholder.
export const menuImage = (filename: string) => `/media/menu/${filename}`;

export const menuCategories: MenuCategory[] = [
  {
    id: 'VEG',
    label: 'VEG',
    items: [
      {
        id: 'veg-steamed',
        name: 'Veg Steamed Momos',
        description: '',
        price: null,
        image: menuImage('steamed-momos.jpg'),
        veg: true,
        category: 'VEG',
        preparation: 'Steamed',
      },
      {
        id: 'veg-fried',
        name: 'Veg Fried Momos',
        description: '',
        price: null,
        image: menuImage('fried-momos.jpg'),
        veg: true,
        category: 'VEG',
        preparation: 'Fried',
      },
      {
        id: 'veg-kurkuri',
        name: 'Veg Kurkuri Momos',
        description: '',
        price: null,
        image: menuImage('kurkuri-momos.jpg'),
        veg: true,
        category: 'VEG',
        preparation: 'Kurkuri',
      },
    ],
  },
  {
    id: 'PANEER',
    label: 'PANEER',
    items: [
      {
        id: 'paneer-steamed',
        name: 'Paneer Steamed Momos',
        description: '',
        price: null,
        image: menuImage('steamed-momos.jpg'),
        veg: true,
        category: 'PANEER',
        preparation: 'Steamed',
      },
      {
        id: 'paneer-fried',
        name: 'Paneer Fried Momos',
        description: '',
        price: null,
        image: menuImage('fried-momos.jpg'),
        veg: true,
        category: 'PANEER',
        preparation: 'Fried',
      },
      {
        id: 'paneer-kurkuri',
        name: 'Paneer Kurkuri Momos',
        description: '',
        price: null,
        image: menuImage('kurkuri-momos.jpg'),
        veg: true,
        category: 'PANEER',
        preparation: 'Kurkuri',
      },
    ],
  },
  {
    id: 'CHICKEN',
    label: 'CHICKEN',
    items: [
      {
        id: 'chicken-steamed',
        name: 'Chicken Steamed Momos',
        description: '',
        price: null,
        image: menuImage('steamed-momos.jpg'),
        veg: false,
        category: 'CHICKEN',
        preparation: 'Steamed',
      },
      {
        id: 'chicken-fried',
        name: 'Chicken Fried Momos',
        description: '',
        price: null,
        image: menuImage('fried-momos.jpg'),
        veg: false,
        category: 'CHICKEN',
        preparation: 'Fried',
      },
      {
        id: 'chicken-kurkuri',
        name: 'Chicken Kurkuri Momos',
        description: '',
        price: null,
        image: menuImage('kurkuri-momos.jpg'),
        veg: false,
        category: 'CHICKEN',
        preparation: 'Kurkuri',
      },
    ],
  },
];
