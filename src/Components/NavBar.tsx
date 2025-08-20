const NavBar: React.FC = () => {
  return (
    <nav className="w-full flex bg-[#111] justify-between px-6 py-4">
      {/* LEFT: Logo */}
      <div>
        <img 
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1920px-Netflix_2015_logo.svg.png"
        alt="Logo" 
        className="fixed h-10"
      />
      </div>

      {/* MIDDLE: Buttons */}
      <div className="flex space-x-2">
        <div className="h-10 bg-slate-500 flex items-center p-6 justify-center rounded-3xl">Home</div>
        <div className="h-10 bg-slate-500 flex items-center p-6 justify-center rounded-3xl">Search</div>
        <div className="h-10 bg-slate-500 flex items-center p-6 justify-center rounded-3xl">Categories</div>
      </div>

      {/* RIGHT: Profile */}
      <div>
        <img 
        src="https://i.pinimg.com/originals/0d/dc/ca/0ddccae723d85a703b798a5e682c23c1.png"
        alt="Profile" 
        className="h-10 rounded-sm"
        />
      </div>
    </nav>
  );
};

export default NavBar;
