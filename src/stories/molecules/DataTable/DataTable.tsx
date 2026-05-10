import { useMemo, useState, useRef, ReactNode } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ColumnDef<T> {
	/** Stable key — also used as React key and as the sort-by identifier. */
	id: string;
	/** Header label. */
	header: string;
	/** Accessor returning the cell node. */
	cell: (row: T) => ReactNode;
	/** When true the column is sortable. Provide `sortValue` for a comparable value. */
	sortable?: boolean;
	sortValue?: (row: T) => string | number;
	className?: string;
	headerClassName?: string;
}

export interface DataTableProps<T> {
	data: T[];
	columns: ColumnDef<T>[];
	/** Stable row identifier accessor. */
	getRowId: (row: T) => string;
	loading?: boolean;
	emptyState?: ReactNode;
	/** Page size; pagination is hidden when `virtual` is true. */
	pageSize?: number;
	/** Enable windowed rendering for very large datasets (>1k rows). */
	virtual?: boolean;
	/** Estimated row height in px — only used when `virtual` is true. */
	rowHeight?: number;
	/** Container height when virtualised. */
	maxHeight?: number;
	className?: string;
}

type SortState = { id: string; dir: 'asc' | 'desc' } | null;

/**
 * `DataTable<T>` is a generic, reusable table.
 *
 * Modes:
 *  - default: paginated, suitable for ≤ a few hundred rows.
 *  - `virtual`: windowed rendering powered by `@tanstack/react-virtual`.
 *    Recommended for ≥1,000 rows (we exercise it with 10k in stories).
 *
 * Sorting, loading skeleton, and empty state are built in.
 */
function DataTable<T>({
	data,
	columns,
	getRowId,
	loading = false,
	emptyState,
	pageSize = 10,
	virtual = false,
	rowHeight = 44,
	maxHeight = 480,
	className,
}: DataTableProps<T>) {
	const [sort, setSort] = useState<SortState>(null);
	const [page, setPage] = useState(0);

	const sorted = useMemo(() => {
		if (!sort) return data;
		const col = columns.find((c) => c.id === sort.id);
		if (!col?.sortValue) return data;
		const copy = [...data];
		copy.sort((a, b) => {
			const av = col.sortValue!(a);
			const bv = col.sortValue!(b);
			if (av < bv) return sort.dir === 'asc' ? -1 : 1;
			if (av > bv) return sort.dir === 'asc' ? 1 : -1;
			return 0;
		});
		return copy;
	}, [data, sort, columns]);

	const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
	const paged = virtual ? sorted : sorted.slice(page * pageSize, (page + 1) * pageSize);

	const toggleSort = (id: string) => {
		setSort((prev) => {
			if (!prev || prev.id !== id) return { id, dir: 'asc' };
			if (prev.dir === 'asc') return { id, dir: 'desc' };
			return null;
		});
	};

	const containerRef = useRef<HTMLDivElement>(null);
	const virtualizer = useVirtualizer({
		count: paged.length,
		getScrollElement: () => containerRef.current,
		estimateSize: () => rowHeight,
		overscan: 8,
		enabled: virtual,
	});

	const SortIcon = ({ id }: { id: string }) => {
		if (sort?.id !== id) return <ChevronsUpDown size={12} className='text-muted-foreground' />;
		return sort.dir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
	};

	if (loading) {
		return (
			<div className={cn('overflow-hidden rounded-md border bg-card', className)}>
				<table className='w-full'>
					<thead>
						<tr>
							{columns.map((c) => (
								<th key={c.id} className='border-b px-3 py-2 text-left text-xs font-medium text-muted-foreground'>
									{c.header}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{Array.from({ length: pageSize }).map((_, i) => (
							<tr key={i} className='border-b last:border-b-0'>
								{columns.map((c) => (
									<td key={c.id} className='px-3 py-3'>
										<div className='h-3 w-3/4 animate-pulse rounded bg-muted' />
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		);
	}

	if (sorted.length === 0) {
		return (
			<div className={cn('flex items-center justify-center rounded-md border bg-card p-12', className)}>
				{emptyState ?? <div className='text-sm text-muted-foreground'>No data to display.</div>}
			</div>
		);
	}

	return (
		<div className={cn('rounded-md border bg-card', className)}>
			<div ref={containerRef} className='overflow-auto' style={virtual ? { maxHeight } : undefined}>
				<table className='w-full'>
					<thead className='sticky top-0 bg-card'>
						<tr>
							{columns.map((c) => (
								<th
									key={c.id}
									className={cn(
										'border-b px-3 py-2 text-left text-xs font-medium text-muted-foreground',
										c.sortable && 'cursor-pointer select-none hover:text-foreground',
										c.headerClassName,
									)}
									onClick={() => c.sortable && toggleSort(c.id)}>
									<span className='inline-flex items-center gap-1'>
										{c.header}
										{c.sortable && <SortIcon id={c.id} />}
									</span>
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{virtual ? (
							<>
								<tr style={{ height: virtualizer.getVirtualItems()[0]?.start ?? 0 }} aria-hidden />
								{virtualizer.getVirtualItems().map((vi) => {
									const row = paged[vi.index];
									return (
										<tr key={getRowId(row)} className='border-b last:border-b-0' style={{ height: rowHeight }}>
											{columns.map((c) => (
												<td key={c.id} className={cn('px-3 py-2 text-sm', c.className)}>
													{c.cell(row)}
												</td>
											))}
										</tr>
									);
								})}
								<tr
									style={{
										height: Math.max(0, virtualizer.getTotalSize() - (virtualizer.getVirtualItems().at(-1)?.end ?? 0)),
									}}
									aria-hidden
								/>
							</>
						) : (
							paged.map((row) => (
								<tr key={getRowId(row)} className='border-b last:border-b-0 hover:bg-muted/40'>
									{columns.map((c) => (
										<td key={c.id} className={cn('px-3 py-2 text-sm', c.className)}>
											{c.cell(row)}
										</td>
									))}
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
			{!virtual && totalPages > 1 && (
				<div className='flex items-center justify-between border-t px-3 py-2 text-xs text-muted-foreground'>
					<span>
						Page {page + 1} of {totalPages} ({sorted.length} rows)
					</span>
					<div className='flex gap-2'>
						<button
							type='button'
							className='rounded border px-2 py-1 disabled:opacity-50'
							onClick={() => setPage((p) => Math.max(0, p - 1))}
							disabled={page === 0}>
							Prev
						</button>
						<button
							type='button'
							className='rounded border px-2 py-1 disabled:opacity-50'
							onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
							disabled={page >= totalPages - 1}>
							Next
						</button>
					</div>
				</div>
			)}
		</div>
	);
}

export default DataTable;
