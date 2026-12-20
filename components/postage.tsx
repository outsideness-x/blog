import styles from './postage.module.css';

function Window() {
  return (
    <>
      <rect width="100" height="106" fill="#282940" />
      <path d="M0 40 29 24l30 8 41-18v92H0Z" fill="#404060" />
      <path d="M0 65 45 45l55 8v53H0Z" fill="#191e35" />
      <path d="M75 10a8 8 0 1 0 10 10q-11 0-10-10Z" fill="#ffe3ad" />
      <path d="M6 48Q40 64 100 31M0 44Q46 69 100 39" fill="none" stroke="#1c1c32" />
      <path d="M25 35 73 32l1 57-49 2Z" fill="#16182b" stroke="#877285" />
      <path d="M30 40 69 37v47l-39 2Z" fill="#ef996c" />
      <path d="M31 43 67 40 66 66 31 79Z" fill="#ffd58a" />
      <path d="M30 39q19 15 1 44m37-46q-16 17 1 42" fill="#c97763" />
      <path d="M48 38v48M30 54l40-2" stroke="#4b3540" strokeWidth="1.7" />
      <path d="M52 85q-3-10 5-15c-10-11 9-17 6-4l-3 4q6 4 6 14Z" fill="#262035" />
      <path d="m21 91 56-3" stroke="#ac8794" strokeWidth="2" />
      <path d="M13 18h6m-3-3v6M88 61h5m-2-3v6M40 11h2M8 80h3M61 23h2" stroke="#ffdfad" />
    </>
  );
}

function Mountains() {
  return (
    <>
      <rect width="100" height="106" fill="#f1d9a8" />
      <circle cx="59" cy="37" r="21" fill="#ce5839" />
      <path d="M0 56 18 32l6 9 10-16 13 22 5-5 16 19 18-21 14 15v51H0" fill="#b4af88" />
      <path d="m0 65 19-28-6 19 19-28-3 14 5-7 6 19 13 9 5-7 15 13 15-24 12 13v48H0Z" fill="#748982" />
      <path d="M0 50q19 8 29 17l3-4 23 14 7-8 7 3 19-16 12-4v54H0" fill="#426566" />
      <path d="M0 63 36 85l18-4 12 3 34-21v43H0" fill="#223f44" />
      <path d="M51 79q-24 5 1 9t-23 18h23q31-13 3-19t-4-8" fill="#e6c997" />
      <path d="M9 24q4-1 6 3 1-4 6-5m1-8q3 0 5 3 2-4 5-4m51 16q3-1 4 2 2-4 5-4" stroke="#263e40" fill="none" />
      <path d="m0 58 18-26 6 9 10-16 13 22 5-5 16 19 18-21 14 15M8 67l12-16m-8 18 10-14m2 20 14-21m-10 22 12-18m44 12 12-15" stroke="#263e40" strokeWidth=".8" opacity=".7" fill="none" />
    </>
  );
}

function Bloom() {
  return (
    <>
      <rect width="100" height="106" fill="#e5b7b7" />
      <ellipse cx="50" cy="53" rx="41" ry="48" fill="#f9ebce" stroke="#984f53" />
      <g stroke="#303943" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M63 99Q39 80 46 41m6 42q22-20 18-52" fill="none" />
        <path d="M52 81Q24 78 21 55q20 3 31 26Zm4 7q6-23 25-28-3 19-25 28Z" fill="#92a689" />
        <path d="M26 61 48 78m12 6 17-18" />
        <path d="M38 40Q26 14 37 10q18-6 9 29 11-27 24-15 8 12-20 21 31-4 19 14-10 12-24-9 5 26-12 20-12-5 5-23-21 16-23-2-2-16 23-5Z" fill="#779cd0" stroke="none" />
        <path d="M36 41Q24 15 35 11q18-6 9 29 11-27 24-15 8 12-20 21 31-4 19 14-10 12-24-9 5 26-12 20-12-5 5-23-21 16-23-2-2-16 23-5Z" fill="none" />
        <circle cx="41" cy="44" r="7" fill="#f3c768" />
        <circle cx="72" cy="30" r="4" fill="#b05e73" />
      </g>
    </>
  );
}

const stamps = [['OROT', Window], ['diple.', Mountains], ['inkept', Bloom]] as const;

export function Postage() {
  return (
    <div className={styles.set} aria-hidden="true">
      {stamps.map(([name, Drawing], index) => (
        <div key={name} className={styles.print}>
          <svg viewBox="0 0 100 128" className={styles.sheet}>
            <Drawing />
            <text x="3" y="123" fontSize="16" fontFamily="chemical">{name}</text>
            <text x="96" y="122" textAnchor="end" fontSize="11" letterSpacing="1">0{index + 1}</text>
          </svg>
        </div>
      ))}
      <svg className={styles.seal} viewBox="0 0 224 112" fill="none" stroke="currentColor">
        <circle cx="168" cy="56" r="51" strokeWidth="2.5" />
        <circle cx="167" cy="57" r="51" opacity=".45" />
        <path d="M121 39h94m-94 34h94M131 35a43 43 0 0 1 74 0m-74 42a43 43 0 0 0 74 0" />
        {[37, 48, 59, 70].map(y => <path key={y} d={`M1 ${y}q10-8 20 0t20 0 20 0 20 0 20 0 18 0`} strokeWidth="1.8" />)}
        <g fill="currentColor" stroke="none" textAnchor="middle">
          <text x="168" y="61" fontSize="12" fontWeight="600" letterSpacing=".6">CHEMICAL PINK</text>
          <text x="168" y="88" fontSize="11" letterSpacing="2">2026</text>
        </g>
        <path d="m159 27 21-7-8 15-4-6-9-2 21-7-12 9-2 6 4-4" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
