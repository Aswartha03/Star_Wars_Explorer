
const BASE_URL = "https://swapi.info/api";

export async function fetchResource(resource) {
  const res = await fetch(`${BASE_URL}/${resource}`);
  if (!res.ok) throw new Error(`Failed to fetch ${resource}`);
  return res.json();
}

export async function fetchResourceById(resource, id) {
  const res = await fetch(`${BASE_URL}/${resource}/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch ${resource}/${id}`);
  return res.json();
}
