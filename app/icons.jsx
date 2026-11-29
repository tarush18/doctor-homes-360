export default function Icon({ name, size = 22 }) {
  const paths = {
    phone: <path d="M5 3h4l2 5-2.5 1.5a15 15 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2C10.2 20.5 3.5 13.8 3 5a2 2 0 0 1 2-2Z"/>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    home: <><path d="M3 11 12 3l9 8"/><path d="M5 10v11h14V10M9 21v-7h6v7"/></>,
    kitchen: <><path d="M3 4h18v16H3zM3 10h18M9 10v10M15 10v10M6 7h3M17 13v3"/></>,
    wardrobe: <><path d="M4 3h16v18H4zM12 3v18M9 12h.01M15 12h.01"/></>,
    sofa: <><path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M5 17h14M5 21v-4M19 21v-4M3 11a2 2 0 0 1 2 2v4h14v-4a2 2 0 1 1 2 2v2"/></>,
    bed: <><path d="M3 5v16M21 10v11M3 17h18M6 10h12a3 3 0 0 1 3 3v4H3v-4a3 3 0 0 1 3-3ZM6 10V7h5v3"/></>,
    office: <><path d="M4 21V3h11v18M15 9h5v12M8 7h3M8 11h3M8 15h3M3 21h18"/></>,
    pencil: <><path d="m3 21 3.7-1 12-12a2 2 0 0 0-2.8-2.8l-12 12L3 21ZM14.5 6.5l3 3"/></>,
    gem: <><path d="m3 8 4-5h10l4 5-9 13L3 8ZM3 8h18M7 3l5 18 5-18"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    receipt: <><path d="M5 3v18l3-2 4 2 4-2 3 2V3l-3 2-4-2-4 2-3-2ZM9 9h6M9 13h6"/></>,
    users: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 14a6 6 0 0 1 4 5v1"/></>,
    key: <><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l2 2M14 9l2 2"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
    facebook: <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2.5c-.8-.2-1.8-.3-3-.3-3 0-5 1.8-5 5.1V9H7v4h3v8"/>,
    youtube: <><path d="M21 8.5a3 3 0 0 0-2-2C17.2 6 12 6 12 6s-5.2 0-7 .5a3 3 0 0 0-2 2A28 28 0 0 0 3 15.5a3 3 0 0 0 2 2c1.8.5 7 .5 7 .5s5.2 0 7-.5a3 3 0 0 0 2-2 28 28 0 0 0 0-7Z"/><path d="m10 9 5 3-5 3V9Z"/></>,
    whatsapp: <><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M8.5 8c.5 3 2.5 5 5.5 6l1.5-1.5M8.5 8 10 7"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
