export interface PagedResult<T> {
  items: T[]
  page: number
  pageSize: number
  totalCount: number
}

export interface Category {
  id: string
  name: string
  slug: string
  productCount: number
}

export interface ProductListItem {
  id: string
  name: string
  slug: string
  price: number
  stockQuantity: number
  primaryImageUrl: string | null
  categoryName: string
}

export interface ProductImage {
  url: string
  alt: string
  isPrimary: boolean
  sortOrder: number
}

export interface ProductDetail {
  id: string
  name: string
  slug: string
  description: string
  price: number
  stockQuantity: number
  category: Pick<Category, 'id' | 'name' | 'slug'>
  images: ProductImage[]
}

export type ProductSort = 'newest' | 'priceAsc' | 'priceDesc' | 'name'

export interface ProductQuery {
  page: number
  pageSize: number
  categoryId?: string
  search?: string
  minPrice?: number
  maxPrice?: number
  inStockOnly?: boolean
  sort?: ProductSort
}
