const PawIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#1d191c" width="14" height="14">
    <circle cx="12" cy="7" r="2.5"/>
    <circle cx="6.5" cy="10" r="2.5"/>
    <circle cx="17.5" cy="10" r="2.5"/>
    <path d="M12,11.5 c-3.5,0 -5.5,2.5 -5.5,5.5 c0,2 2.5,3 5.5,3 c3,0 5.5,-1 5.5,-3 c0,-3 -2,-5.5 -5.5,-5.5 z"/>
  </svg>
);

function Logo() {
  return (
    <div className="custom-logo">
      <div className="logo-squares">
        <div className="square square-1"><PawIcon /></div>
        <div className="square square-2"><PawIcon /></div>
        <div className="square square-3"><PawIcon /></div>
        <div className="square square-4"><PawIcon /></div>
        <div className="square square-5"><PawIcon /></div>
        <div className="square square-6"><PawIcon /></div>
      </div>
      <div className="logo-text">GESTÃO EM ONGS</div>
    </div>
  );
}

export default Logo;
