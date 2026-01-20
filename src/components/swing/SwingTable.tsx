import React, { useState } from 'react';

interface SwingTableProps<T> {
  columns: { key: keyof T; header: string; width?: string }[];
  data: T[];
  onRowSelect?: (row: T, index: number) => void;
  selectedIndex?: number;
  className?: string;
}

/**
 * Composant SwingTable - Simule un JTable Java Swing
 * Tableau avec sélection de ligne
 */
function SwingTable<T extends Record<string, any>>({
  columns,
  data,
  onRowSelect,
  selectedIndex = -1,
  className = ''
}: SwingTableProps<T>) {
  return (
    <div className={`border-2 border-t-gray-400 border-l-gray-400 border-r-white border-b-white overflow-auto ${className}`}>
      <table className="swing-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={String(col.key)} style={{ width: col.width }}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center text-muted-foreground py-4">
                Aucune donnée
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr
                key={index}
                className={`cursor-pointer ${selectedIndex === index ? 'selected' : ''}`}
                onClick={() => onRowSelect?.(row, index)}
              >
                {columns.map((col) => (
                  <td key={String(col.key)}>{String(row[col.key] ?? '')}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SwingTable;
