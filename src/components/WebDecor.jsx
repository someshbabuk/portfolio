export default function WebDecor({ position = 'top-right' }) {
  return (
    <svg
      className={`web-decor web-decor--${position}`}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M200,0 L200,200 M0,0 L200,200 M100,0 L200,100 M0,0 L200,0"
        stroke="#E8192C"
        strokeWidth="0.6"
        fill="none"
      />
      <path
        d="M200,0 Q150,50 200,100 M200,0 Q100,0 200,100"
        stroke="#E8192C"
        strokeWidth="0.4"
        fill="none"
      />
      <circle cx="200" cy="0" r="60" fill="none" stroke="#E8192C" strokeWidth="0.3" />
      <circle cx="200" cy="0" r="120" fill="none" stroke="#E8192C" strokeWidth="0.2" />
    </svg>
  );
}
