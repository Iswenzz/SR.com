"use client";

import { useMemo, useState } from "react";

// Search and pagination for lists drawn by hand instead of with Table.
const usePaged = <T>(data: T[], search?: (row: T) => string, pageSize = 20) => {
	const [query, setQueryValue] = useState("");
	const [page, setPage] = useState(0);
	const [previousData, setPreviousData] = useState(data);

	if (previousData !== data) {
		setPreviousData(data);
		setPage(0);
	}

	const filtered = useMemo(() => {
		const value = query.trim().toLowerCase();
		if (!search || !value) return data;
		return data.filter(row => search(row).toLowerCase().includes(value));
	}, [data, search, query]);

	const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
	const offset = page * pageSize;

	return {
		query,
		setQuery: (value: string) => {
			setQueryValue(value);
			setPage(0);
		},
		page,
		pageCount,
		setPage,
		offset,
		total: filtered.length,
		rows: filtered.slice(offset, offset + pageSize),
		canPrevious: page > 0,
		canNext: page < pageCount - 1,
		previous: () => setPage(Math.max(0, page - 1)),
		next: () => setPage(Math.min(pageCount - 1, page + 1))
	};
};

export default usePaged;
