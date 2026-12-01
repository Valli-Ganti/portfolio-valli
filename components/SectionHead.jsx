export default function SectionHead({ number, label, line1, line2, note }) {
  return (
    <>
      <p className="label"><b>{number}</b> / {label}</p>
      <div className="head">
        <h2>{line1}<br /><em>{line2}</em></h2>
        {note && <p className="note">{note}</p>}
      </div>
    </>
  );
}
