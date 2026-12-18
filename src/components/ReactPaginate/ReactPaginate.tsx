import css from './ReactPaginate.module.css'
import ReactPaginateModule from 'react-paginate'
import type { ReactPaginateProps } from '../../types/movie'

export default function ReactPaginate({
    totalPages,
    page,
    setPage,
}: ReactPaginateProps) {

    const ReactPaginateComponent = (ReactPaginateModule as unknown as typeof ReactPaginateModule & {
        default: typeof ReactPaginateModule
    }).default
    return (
        <ReactPaginateComponent pageCount={totalPages}
            pageRangeDisplayed={5}
            marginPagesDisplayed={1}
            onPageChange={({ selected }) => setPage(selected + 1)}
            forcePage={page - 1}
            containerClassName={css.pagination}
            activeClassName={css.active}
            nextLabel="→"
            previousLabel="←"
        />
    )
}