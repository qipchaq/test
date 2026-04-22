const BASE = 'https://dummyjson.com';

export async function fetchCategories(): Promise<string[]> {
  const response = await fetch(`${BASE}/products/category-list`);
  if (!response.ok)
    throw new Error(`Categories fetch failed: ${response.status}`);
  return response.json();
}

export type LoanSubmitBody = { title: string };

export async function postLoan(body: LoanSubmitBody): Promise<unknown> {
  const response = await fetch(`${BASE}/products/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Submit failed: ${response.status}`);
  return response.json();
}
