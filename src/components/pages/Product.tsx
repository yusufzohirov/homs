import axios from "axios"
import { useCallback, useEffect, useState } from "react"
import { getToken } from "@/lib/Token"
import { Button } from "../ui/button"

const productApi = "https://test-swagger-2ph6.onrender.com/products"

type Product = {
  id: number
  name: string
  image?: string
}

type ProductResponse = {
  data?: Product[]
  totalPages?: number
  totalPage?: number
  total?: number
}

function ProductPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [totalPages, setTotalPages] = useState(1)
  const [error, setError] = useState<string | null>(null)

  const getProducts = useCallback(async () => {
    try {
      setError(null)
      const response = await axios.get<Product[] | ProductResponse>(productApi, {
        params: { page, limit: pageSize },
        headers: { Authorization: `Bearer ${getToken() ?? ""}` },
      })
      const payload = response.data
      const items = Array.isArray(payload) ? payload : (payload.data ?? [])
      setProducts(items)

      if (!Array.isArray(payload)) {
        const pages = payload.totalPages ?? payload.totalPage
        setTotalPages(
          pages ?? (payload.total ? Math.ceil(payload.total / pageSize) : page),
        )
      } else {
        setTotalPages(page)
      }
    } catch {
      setError("Не удалось загрузить товары. Попробуйте ещё раз.")
    }
  }, [page, pageSize])

  useEffect(() => {
    void getProducts()
  }, [getProducts])

  return (
    <section className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Товары</h1>
      {error && <p role="alert" className="text-destructive">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article key={product.id} className="space-y-2 rounded-lg border p-4">
            {product.image && (
              <img
                src={product.image}
                className="h-40 w-full rounded object-cover"
                alt={product.name}
              />
            )}
            <p className="text-sm text-muted-foreground">ID: {product.id}</p>
            <h2 className="font-medium">{product.name}</h2>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="page-size">Количество на странице</label>
        <select
          id="page-size"
          className="h-8 rounded-md border bg-background px-2"
          value={pageSize}
          onChange={(event) => {
            setPageSize(Number(event.target.value))
            setPage(1)
          }}
        >
          {[5, 10, 20, 50].map((size) => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
          <Button
            key={pageNumber}
            type="button"
            variant={pageNumber === page ? "default" : "outline"}
            aria-current={pageNumber === page ? "page" : undefined}
            onClick={() => setPage(pageNumber)}
          >
            {pageNumber}
          </Button>
        ))}
      </div>
    </section>
  )
}

export default ProductPage
