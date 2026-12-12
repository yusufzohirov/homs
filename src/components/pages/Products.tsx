const PRODUCTS = [
  { id: 1, name: "Nike Air", category: "shoes", price: 120 },
  { id: 2, name: "Adidas Run", category: "shoes", price: 90 },
  { id: 3, name: "Puma Cap", category: "hats", price: 25 },
  { id: 4, name: "Nike Hoodie", category: "clothes", price: 70 },
  { id: 5, name: "Adidas Shirt", category: "clothes", price: 40 },
  { id: 6, name: "Reebok Classic", category: "shoes", price: 80 },
  { id: 7, name: "New Era Cap", category: "hats", price: 30 },
  { id: 8, name: "Puma Jacket", category: "clothes", price: 110 },
];

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "all";
  const sort = searchParams.get("sort") ?? "default";
  const page = Number(searchParams.get("page") ?? 1);

  setSearchParams(next, { replace: true });
  return <div></div>;
}

export default Products;
