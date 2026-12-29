import { categoryName, categoryQuery, toDepartments } from './departments.utils';

describe('toDepartments', () => {
  it('keeps categories it does not know under More', () => {
    const categories = ['laptops', 'garden', 'beauty'].map((slug) => ({
      slug,
      name: slug,
      url: '',
    }));
    expect(
      toDepartments(categories).map(({ name, categories }) => [
        name,
        categories.map((c) => c.slug),
      ]),
    ).toEqual([
      ['Beauty', ['beauty']],
      ['Technology', ['laptops']],
      ['More', ['garden']],
    ]);
  });
});

describe('categoryQuery', () => {
  it('opens a category with its department beside it', () => {
    expect(categoryQuery('womens-bags')).toEqual({ department: 'women', category: 'womens-bags' });
    expect(categoryQuery('garden')).toEqual({ department: 'more', category: 'garden' });
  });
});

describe('categoryName', () => {
  it('writes the API’s names the way people do', () => {
    expect(categoryName('Womens Dresses')).toBe('Women’s dresses');
    expect(categoryName('mens shirts')).toBe('Men’s shirts');
    expect(categoryName('Laptops')).toBe('Laptops');
  });
});
