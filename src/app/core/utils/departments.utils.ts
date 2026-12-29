import { Params } from '@angular/router';

import { Category } from '../models/product.model';

export interface Department {
  slug: string;
  name: string;
  categories: Category[];
}

/** The shop floor, in the order it is walked. `face` is the product pictured for the department. */
export const departmentList = [
  {
    slug: 'home',
    name: 'Home',
    face: 12,
    categories: ['furniture', 'home-decoration', 'kitchen-accessories', 'groceries'],
  },
  {
    slug: 'women',
    name: 'Women',
    face: 173,
    categories: [
      'womens-dresses',
      'womens-bags',
      'womens-shoes',
      'womens-jewellery',
      'womens-watches',
      'tops',
    ],
  },
  {
    slug: 'men',
    name: 'Men',
    face: 91,
    categories: ['mens-shirts', 'mens-shoes', 'mens-watches', 'sunglasses'],
  },
  {
    slug: 'beauty',
    name: 'Beauty',
    face: 10,
    categories: ['beauty', 'fragrances', 'skin-care'],
  },
  {
    slug: 'technology',
    name: 'Technology',
    face: 101,
    categories: ['laptops', 'smartphones', 'tablets', 'mobile-accessories'],
  },
  {
    slug: 'out-and-about',
    name: 'Out and about',
    face: 116,
    categories: ['sports-accessories', 'motorcycle', 'vehicle'],
  },
];

/** Groups the API's flat category list. Anything new lands under "More". */
export function toDepartments(categories: Category[]): Department[] {
  const known = new Set(departmentList.flatMap((department) => department.categories));
  const groups = departmentList.map(({ slug, name, categories: slugs }) => ({
    slug,
    name,
    categories: slugs
      .map((category) => categories.find((item) => item.slug === category))
      .filter((category) => category !== undefined),
  }));

  return [
    ...groups,
    {
      slug: 'more',
      name: 'More',
      categories: categories.filter((category) => !known.has(category.slug)),
    },
  ].filter((department) => department.categories.length > 0);
}

export function departmentOf(category: string): string {
  return departmentList.find((item) => item.categories.includes(category))?.slug ?? 'more';
}

/** The API writes "Womens Dresses". */
export function categoryName(name: string): string {
  const words = name.replace(/^(wom|m)ens /i, '$1en’s ').toLowerCase();
  return words[0].toUpperCase() + words.slice(1);
}

/** The query that opens a category, with its department beside it. */
export function categoryQuery(category: string): Params {
  return { department: departmentOf(category), category };
}
