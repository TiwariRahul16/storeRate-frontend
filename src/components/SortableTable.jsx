import { useState } from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";

const SortableTable = ({ columns, data, emptyMessage = "No data found" }) => {
    const [sortField, setSortField] = useState(null);
    const [sortOrder, setSortOrder] = useState("asc");

    const handleSort = (field) => {
        if (!field) return;
        if (sortField === field) {
            setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
        } else {
            setSortField(field);
            setSortOrder("asc");
        }
    };

    const sorted = [...data].sort((a, b) => {
        if (!sortField) return 0;
        const valA = a[sortField] ?? "";
        const valB = b[sortField] ?? "";
        const cmp = String(valA).localeCompare(String(valB), undefined, { numeric: true });
        return sortOrder === "asc" ? cmp : -cmp;
    });

    const SortIcon = ({ field }) => {
        if (sortField !== field) return <ChevronsUpDown size={14} className="sort-icon muted" />;
        return sortOrder === "asc"
            ? <ChevronUp size={14} className="sort-icon active" />
            : <ChevronDown size={14} className="sort-icon active" />;
    };

    return (
        <div className="table-wrapper">
            <table className="table">
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                onClick={() => col.sortable !== false && handleSort(col.key)}
                                className={col.sortable !== false ? "sortable-th" : ""}
                            >
                                <span className="th-inner">
                                    {col.label}
                                    {col.sortable !== false && <SortIcon field={col.key} />}
                                </span>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {sorted.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="empty-cell">
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        sorted.map((row, i) => (
                            <tr key={row.id ?? i}>
                                {columns.map((col) => (
                                    <td key={col.key}>
                                        {col.render ? col.render(row) : row[col.key] ?? "—"}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default SortableTable;
