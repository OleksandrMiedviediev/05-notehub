import type { ComponentType } from 'react'
import ReactPaginate, { type ReactPaginateProps } from 'react-paginate'
import css from './Pagination.module.css'

const ReactPaginateComponent = (
  ReactPaginate as unknown as { default: ComponentType<ReactPaginateProps> }
).default

export interface PaginationProps {
  pageCount: number
  currentPage: number
  onPageChange: (page: number) => void
}

function Pagination({
  pageCount,
  currentPage,
  onPageChange,
}: PaginationProps) {
  if (pageCount <= 1) {
    return null
  }

  return (
    <ReactPaginateComponent
      pageCount={pageCount}
      forcePage={currentPage - 1}
      onPageChange={({ selected }) => onPageChange(selected + 1)}
      containerClassName={css.pagination}
      activeClassName={css.active}
      previousLabel="&lt;"
      nextLabel="&gt;"
      breakLabel="..."
    />
  )
}

export default Pagination