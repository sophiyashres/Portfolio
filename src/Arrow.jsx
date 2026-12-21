const paths = {
  external: 'M6 18 18 6M8 6h10v10',
  up: 'M12 20V4M5 11l7-7 7 7',
  down: 'M12 4v16M5 13l7 7 7-7',
};

export default function Arrow({ direction = 'external' }) {
  return (
    <svg className="link-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d={paths[direction]} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
