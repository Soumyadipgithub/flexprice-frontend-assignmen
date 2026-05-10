import { FC, useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useDebounce } from 'use-debounce';
import Input from '@/components/atoms/Input/Input';
import { cn } from '@/lib/utils';

export interface SearchBarProps {
	/** Initial value. */
	defaultValue?: string;
	/** Fired after `debounceMs` of inactivity. */
	onSearch: (query: string) => void;
	placeholder?: string;
	/** Debounce window in ms. Default 250. */
	debounceMs?: number;
	className?: string;
}

/**
 * `SearchBar` — a debounced search field built on top of `<Input>`. Reuses the
 * project's existing `use-debounce` dependency so the timing logic stays in one
 * place. The clear button resets the field and triggers `onSearch('')`.
 */
const SearchBar: FC<SearchBarProps> = ({ defaultValue = '', onSearch, placeholder = 'Search…', debounceMs = 250, className }) => {
	const [value, setValue] = useState(defaultValue);
	const [debounced] = useDebounce(value, debounceMs);

	useEffect(() => {
		onSearch(debounced);
	}, [debounced, onSearch]);

	return (
		<div className={cn('relative', className)}>
			<Input
				value={value}
				onChange={setValue}
				placeholder={placeholder}
				inputPrefix={<Search size={14} className='text-muted-foreground' />}
				suffix={
					value ? (
						<button
							type='button'
							aria-label='Clear search'
							onClick={() => setValue('')}
							className='inline-flex h-5 w-5 items-center justify-center rounded hover:bg-muted'>
							<X size={12} />
						</button>
					) : undefined
				}
			/>
		</div>
	);
};

export default SearchBar;
