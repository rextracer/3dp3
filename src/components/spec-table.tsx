export function SpecTable({ title, rows }: { title: string; rows: Array<[string, string]> }) {
  return (
    <table className="w-full border-collapse border border-line text-left">
      <caption className="border border-b-0 border-line px-4 py-3 text-left font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
        {title}
      </caption>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label} className="border-t border-line">
            <th scope="row" className="w-[34%] px-4 py-3 align-top font-mono text-[11px] font-normal tracking-[0.08em] text-dim uppercase">
              {label}
            </th>
            <td className="px-4 py-3 text-sm leading-6 text-ink">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
