import { Category } from '../models/product.model';

export interface Department {
  name: string;
  categories: Category[];
}

const departments: Record<string, string[]> = {
  Home: ['furniture', 'home-decoration', 'kitchen-accessories', 'groceries'],
  Beauty: ['beauty', 'fragrances', 'skin-care'],
  Women: [
    'womens-bags',
    'womens-dresses',
    'womens-jewellery',
    'womens-shoes',
    'womens-watches',
    'tops',
  ],
  Men: ['mens-shirts', 'mens-shoes', 'mens-watches', 'sunglasses'],
  Technology: ['laptops', 'smartphones', 'tablets', 'mobile-accessories'],
  'Out and about': ['sports-accessories', 'motorcycle', 'vehicle'],
};

/** Groups the API's flat category list. Anything new lands under "More". */
export function toDepartments(categories: Category[]): Department[] {
  const known = new Set(Object.values(departments).flat());
  const groups = Object.entries(departments).map(([name, slugs]) => ({
    name,
    categories: slugs
      .map((slug) => categories.find((category) => category.slug === slug))
      .filter((category) => category !== undefined),
  }));

  return [
    ...groups,
    { name: 'More', categories: categories.filter((category) => !known.has(category.slug)) },
  ].filter((department) => department.categories.length > 0);
}
