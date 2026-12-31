// A pure function keeps filtering easy to understand and test.
export function filterProviders(providers, search = '', category = 'All categories') {
  const query = search.trim().toLowerCase();
  return providers.filter((provider) => {
    const matchesCategory = category === 'All categories' || provider.category === category;
    const matchesSearch = [provider.name, provider.category, provider.city, provider.description]
      .some((value) => value.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });
}
